import { api } from './api';

export const getReportSummary = async () => {
  const response = await api.get('/report/');
  return response.data;
};

export const exportPdf = async () => {
  const response = await api.get('/report/', { responseType: 'blob' });
  return response.data;
};

export const exportExcel = async () => {
  const response = await api.get('/report/', { responseType: 'blob' });
  return response.data;
};
