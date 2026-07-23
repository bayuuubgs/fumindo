<template>
  <form class="asset-form" @submit.prevent="handleSubmit">
    <h2 class="form-title">{{ isEditing ? 'Ubah Asset' : 'Tambah Asset Baru' }}</h2>

    <div class="field">
      <label for="asset_name">Nama Asset</label>
      <input
        id="asset_name"
        v-model="form.asset_name"
        type="text"
        placeholder="Contoh: Kertas A4"
        required
      />
    </div>

    <div class="field">
      <label for="stock_quantity">Jumlah Stok</label>
      <input
        id="stock_quantity"
        v-model.number="form.stock_quantity"
        type="number"
        min="0"
        required
      />
    </div>

    <div class="field">
      <label for="category">Kategori</label>
      <select id="category" v-model="form.category" required>
        <option disabled value="">Pilih kategori</option>
        <option value="Consumable">Consumable</option>
        <option value="Non-Consumable">Non-Consumable</option>
      </select>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ isEditing ? 'Simpan Perubahan' : 'Tambah Asset' }}
      </button>
      <button
        v-if="isEditing"
        type="button"
        class="btn btn-ghost"
        @click="$emit('cancel')"
      >
        Batal
      </button>
    </div>
  </form>
</template>

<script>
export default {
  name: 'AssetForm',
  props: {
    editingAsset: {
      type: Object,
      default: null,
    },
  },
  emits: ['submit', 'cancel'],
  data() {
    return {
      form: {
        asset_name: '',
        stock_quantity: 0,
        category: '',
      },
    };
  },
  computed: {
    isEditing() {
      return !!this.editingAsset;
    },
  },
  watch: {
    editingAsset: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.form = { ...newVal };
        } else {
          this.resetForm();
        }
      },
    },
  },
  methods: {
    handleSubmit() {
      this.$emit('submit', { ...this.form });
      if (!this.isEditing) {
        this.resetForm();
      }
    },
    resetForm() {
      this.form = { asset_name: '', stock_quantity: 0, category: '' };
    },
  },
};
</script>

<style scoped>
.asset-form {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  width: 380px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #eef2f7;
  transition: 0.3s;
}

.asset-form:hover {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
}

.form-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 22px;
  position: relative;
  padding-left: 16px;
}

.form-title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 2px;
  width: 6px;
  height: 24px;
  background: #2563eb;
  border-radius: 999px;
}

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

.field label {
  margin-bottom: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #4b5563;
}

.field input,
.field select {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #f9fafb;
  font-size: .92rem;
  transition: all .25s;
  color: #374151;
}

.field input:hover,
.field select:hover {
  border-color: #93c5fd;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: #2563eb;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(37,99,235,.12);
}

.field input::placeholder {
  color: #9ca3af;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 25px;
}

.btn {
  flex: 1;
  padding: 11px 16px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: .9rem;
  transition: .25s;
}

.btn-primary {
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: white;
  box-shadow: 0 5px 14px rgba(37,99,235,.25);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 18px rgba(37,99,235,.35);
}

.btn-ghost {
  background: #f9fafb;
  color: #374151;
  border: 1px solid #d1d5db;
}

.btn-ghost:hover {
  background: #eef2ff;
  border-color: #2563eb;
  color: #2563eb;
}

@media (max-width: 768px) {

  .asset-form {
    width: 100%;
  }

  .form-actions {
    flex-direction: column;
  }

}
</style>
