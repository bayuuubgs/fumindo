import axios from 'axios';

// Sesuaikan base URL ini jika backend berjalan di port/host lain
const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  getAll() {
    return api.get('/asset');
  },
  getOne(id) {
    return api.get(`/asset/${id}`);
  },
  create(data) {
    return api.post('/asset', data);
  },
  update(id, data) {
    return api.patch(`/asset/${id}`, data);
  },
  remove(id) {
    return api.delete(`/asset/${id}`);
  },
};
