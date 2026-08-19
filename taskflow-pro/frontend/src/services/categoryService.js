import api from './api';

export const fetchCategories = () => api.get('/categories').then((r) => r.data);
export const createCategory = (payload) => api.post('/categories', payload).then((r) => r.data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`).then((r) => r.data);
