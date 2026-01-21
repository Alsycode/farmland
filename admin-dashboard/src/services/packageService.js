import api from './apiClient';

export default {
  list: () => api.get('/packages').then(r => r.data),
  get: (id) => api.get(`/packages/${id}`).then(r => r.data),
  create: (data) => api.post('/packages', data).then(r => r.data),
  update: (id, data) => api.put(`/packages/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/packages/${id}`).then(r => r.data)
};
