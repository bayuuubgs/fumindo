<template>
  <div class="page">
    <header class="page-header">
      <h1>Asset Fumindo</h1>
      <p>Manajemen data asset — tambah, ubah, lihat, dan hapus</p>
    </header>

    <div v-if="errorMsg" class="error-banner">{{ errorMsg }}</div>

    <main class="content">
      <AssetList
        :assets="displayedAssets"
        :loading="loading"
        :is-searching="searchResult !== null"
        :searched-id="searchedId"
        @edit="startEdit"
        @delete="deleteAsset"
        @search="searchById"
        @clear-search="clearSearch"
      />
      <AssetForm
        :editing-asset="editingAsset"
        @submit="saveAsset"
        @cancel="cancelEdit"
      />
    </main>
  </div>
</template>

<script>
import AssetList from './components/AssetList.vue';
import AssetForm from './components/AssetForm.vue';
import assetApi from './services/api';

export default {
  name: 'App',
  components: { AssetList, AssetForm },
  data() {
    return {
      assets: [],
      loading: false,
      editingAsset: null,
      errorMsg: '',
      searchResult: null, // null = mode tampil semua data; array = hasil pencarian by id
      searchedId: null,
    };
  },
  computed: {
    displayedAssets() {
      return this.searchResult !== null ? this.searchResult : this.assets;
    },
  },
  created() {
    this.loadAssets();
  },
  methods: {
    async loadAssets() {
      this.loading = true;
      this.errorMsg = '';
      try {
        const res = await assetApi.getAll();
        this.assets = res.data;
      } catch (err) {
        this.errorMsg = 'Gagal memuat data. Pastikan backend NestJS sudah berjalan di port 3000.';
      } finally {
        this.loading = false;
      }
    },
    startEdit(asset) {
      this.editingAsset = asset;
    },
    cancelEdit() {
      this.editingAsset = null;
    },
    async saveAsset(formData) {
      this.errorMsg = '';
      try {
        if (this.editingAsset) {
          await assetApi.update(this.editingAsset.asset_id, formData);
          this.editingAsset = null;
        } else {
          await assetApi.create(formData);
        }
        this.clearSearch();
        await this.loadAssets();
      } catch (err) {
        this.errorMsg = 'Gagal menyimpan data. Periksa kembali input Anda.';
      }
    },
    async searchById(id) {
      this.errorMsg = '';
      this.searchedId = id;
      try {
        // Endpoint ini memanggil GET /asset/:id di backend NestJS
        const res = await assetApi.getOne(id);
        this.searchResult = [res.data];
      } catch (err) {
        this.searchResult = []; // tidak ditemukan -> tampilkan state kosong
      }
    },
    clearSearch() {
      this.searchResult = null;
      this.searchedId = null;
    },
    async deleteAsset(id) {
      if (!confirm('Yakin ingin menghapus asset ini?')) return;
      this.errorMsg = '';
      try {
        await assetApi.remove(id);
        this.clearSearch();
        await this.loadAssets();
      } catch (err) {
        this.errorMsg = 'Gagal menghapus data.';
      }
    },
  },
};
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: #f4f5f7;
}

.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 20px 60px;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h1 {
  font-size: 1.5rem;
  color: #1f2937;
  margin: 0 0 4px;
}

.page-header p {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
}

.content {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.error-banner {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #f3c6c6;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  margin-bottom: 18px;
}

@media (max-width: 720px) {
  .content {
    flex-direction: column;
  }
}
</style>