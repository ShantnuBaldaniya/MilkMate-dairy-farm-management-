import { api } from './api';

export interface MilkPayload {
  animal: string;
  session: 'Morning' | 'Evening';
  liters: number;
  price: number;
  collection_date: string;
}

export const addMilkRecord = async (payload: MilkPayload) => {
  const response = await api.post('/add-milk/', payload);
  return response.data;
};

export const getMilkRecords = async () => {
  const response = await api.get('/get-milk-records/');
  return response.data;
};

export const getMilkRecordById = async (id: string | number) => {
  const response = await api.get(`/get-milk-records/${id}/`);
  return response.data;
};

export const updateMilkRecord = async (id: string | number, payload: Partial<MilkPayload>) => {
  const response = await api.put(`/update-milk-records/${id}/`, payload);
  return response.data;
};

export const deleteMilkRecord = async (id: string | number) => {
  const response = await api.delete(`/del-milk-records/${id}/`);
  return response.data;
};
