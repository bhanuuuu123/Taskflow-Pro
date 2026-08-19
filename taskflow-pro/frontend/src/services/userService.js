import api from './api';

export const getProfile = () => api.get('/users/profile').then((r) => r.data);
export const updateProfile = (formDataOrPayload, isFormData = false) =>
  api
    .put('/users/profile', formDataOrPayload, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
    })
    .then((r) => r.data);
export const updatePassword = (payload) => api.put('/users/password', payload).then((r) => r.data);
