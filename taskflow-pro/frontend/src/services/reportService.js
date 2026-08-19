import api from './api';

export const fetchReport = (period = 'weekly') =>
  api.get('/reports', { params: { period } }).then((r) => r.data);
