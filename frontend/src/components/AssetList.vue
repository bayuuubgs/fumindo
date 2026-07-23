<template>
  <div class="asset-list">
    <div class="list-header">
      <div class="heading">
        <h2 class="list-title">Daftar Asset</h2>
        <p class="list-subtitle">Semua asset yang tercatat dalam sistem</p>
      </div>
      <span class="count-badge">{{ assets.length }} item</span>
    </div>

    <form class="search-bar" @submit.prevent="submitSearch">
      <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
        <path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <input
        v-model="searchId"
        type="number"
        min="1"
        placeholder="Cari asset berdasarkan ID..."
        class="search-input"
      />
      <button type="submit" class="btn-search">Cari</button>
      <button
        v-if="isSearching"
        type="button"
        class="btn-search btn-search-clear"
        @click="handleClear"
      >
        Tampilkan Semua
      </button>
    </form>

    <div v-if="isSearching" class="search-status">
      Menampilkan hasil pencarian untuk ID <strong>#{{ searchedId }}</strong>
      <span class="search-source">(GET /asset/{{ searchedId }})</span>
    </div>

    <div v-if="loading" class="state-msg">
      <div class="spinner"></div>
      <span>Memuat data...</span>
    </div>

    <div v-else-if="assets.length === 0 && isSearching" class="empty-state">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="7" stroke="#c7ccd3" stroke-width="1.5"/>
        <path d="m21 21-4.35-4.35" stroke="#c7ccd3" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <p class="empty-title">Asset tidak ditemukan</p>
      <p class="empty-subtitle">Tidak ada asset dengan ID #{{ searchedId }}</p>
    </div>

    <div v-else-if="assets.length === 0" class="empty-state">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 7L12 3L21 7M3 7L12 11M3 7V17L12 21M21 7L12 11M21 7V17L12 21M12 11V21" stroke="#c7ccd3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="empty-title">Belum ada asset</p>
      <p class="empty-subtitle">Tambahkan asset baru lewat form di sebelah kanan</p>
    </div>

    <div v-else class="table-wrapper">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Asset</th>
            <th>Stok</th>
            <th>Kategori</th>
            <th class="th-actions">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="asset in assets" :key="asset.asset_id" class="row">
            <td>
              <span class="id-badge">#{{ asset.asset_id }}</span>
            </td>
            <td class="cell-name">{{ asset.asset_name }}</td>
            <td>
              <span class="stock" :class="{ 'stock-low': asset.stock_quantity <= 5 }">
                {{ asset.stock_quantity }}
              </span>
            </td>
            <td>
              <span
                class="tag"
                :class="asset.category === 'Consumable' ? 'tag-consumable' : 'tag-non'"
              >
                <span class="tag-dot"></span>
                {{ asset.category }}
              </span>
            </td>
            <td class="actions">
              <button class="btn-icon" @click="$emit('edit', asset)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Edit
              </button>
              <button class="btn-icon btn-danger" @click="$emit('delete', asset.asset_id)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AssetList',
  props: {
    assets: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    isSearching: {
      type: Boolean,
      default: false,
    },
    searchedId: {
      type: [Number, String],
      default: null,
    },
  },
  emits: ['edit', 'delete', 'search', 'clear-search'],
  data() {
    return {
      searchId: '',
    };
  },
  methods: {
    submitSearch() {
      if (!this.searchId) return;
      this.$emit('search', Number(this.searchId));
    },
    handleClear() {
      this.searchId = '';
      this.$emit('clear-search');
    },
  },
};
</script>


<style scoped>
.asset-list {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #eef2f7;
  flex: 1;
  transition: 0.3s;
}

.asset-list:hover {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f3f4f6;
}

.list-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  position: relative;
}

.list-title::before {
  content: "";
  width: 6px;
  height: 24px;
  background: #2563eb;
  position: absolute;
  left: -14px;
  top: 2px;
  border-radius: 10px;
}

.count-badge {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: white;
  font-size: .8rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(37,99,235,.25);
}
.search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8f9fa;
  border: 1px solid #e9ebee;
  border-radius: 9px;
  padding: 6px 10px;
  margin-bottom: 14px;
}

.search-icon {
  color: #9aa1ac;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 0.85rem;
  color: #1a2029;
  padding: 6px 0;
}
.search-input:focus {
  outline: none;
}
.search-input::-webkit-inner-spin-button {
  opacity: 0.5;
}

.btn-search {
  border: none;
  background: #2563eb;
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}
.btn-search:hover {
  background: #1a46a6;
}

.btn-search-clear {
  background: #ffffff;
  color: #4b5563;
  border: 1px solid #d1d5db;
}
.btn-search-clear:hover {
  background: #f3f4f6;
}

.search-status {
  font-size: 0.8rem;
  color: #4b5563;
  background: #eef6f4;
  border: 1px solid #d9ece7;
  padding: 7px 12px;
  border-radius: 7px;
  margin-bottom: 14px;
}

.search-source {
  color: #8b93a1;
  font-family: 'SFMono-Regular', Consolas, monospace;
  font-size: 0.75rem;
  margin-left: 4px;
}

.state-msg {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #8b93a1;
  font-size: 0.9rem;
  padding: 32px 0;
  justify-content: center;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #e2e5e9;
  border-top-color: #364c7d;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 44px 20px;
  gap: 6px;
}

.empty-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #4b5563;
  margin: 10px 0 0;
}

.empty-subtitle {
  font-size: 0.82rem;
  color: #9aa1ac;
  margin: 0;
}

.state-msg {
  text-align: center;
  color: #6b7280;
  padding: 40px 0;
  font-size: .95rem;
}

.table {
  width: 100%;
  border-collapse: collapse;
  overflow: hidden;
}

.table thead {
  background: #f8fafc;
}

.table th {
  padding: 14px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #6b7280;
  font-weight: 700;
  border-bottom: 2px solid #e5e7eb;
}

.table td {
  padding: 16px 14px;
  color: #374151;
  border-bottom: 1px solid #eef2f7;
  transition: .2s;
}

.table tbody tr {
  transition: all .25s;
}

.table tbody tr:hover {
  background: #f9fbff;
  transform: scale(1.003);
}

.tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  min-width: 120px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
}

.tag-consumable {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #6ee7b7;
}

.tag-non {
  background: #ecfdf5;
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fdba74;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn-icon {
  padding: 7px 14px;
  border: none;
  border-radius: 8px;
  font-size: .8rem;
  font-weight: 600;
  cursor: pointer;
  transition: .25s;
  background: #eff6ff;
  color: #2563eb;
}

.btn-icon:hover {
  background: #2563eb;
  color: white;
  transform: translateY(-2px);
}

.btn-danger {
  background: #fef2f2;
  color: #dc2626;
}

.btn-danger:hover {
  background: #dc2626;
  color: white;
}

@media (max-width: 768px) {

  .asset-list {
    overflow-x: auto;
  }

  .table {
    min-width: 700px;
  }

  .actions {
    flex-direction: column;
  }

}
</style>
