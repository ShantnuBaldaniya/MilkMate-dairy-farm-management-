import { api } from './api';

export interface MilkPricePayload {
  animal_type: string;
  price: number;
}

export const addMilkPrice = async (payload: MilkPricePayload) => {
  const response = await api.post('/add-milk-price/', payload);
  return response.data;
};

export const getMilkPrices = async () => {
  const response = await api.get('/get-milk-price/');
  return response.data;
};

export const updateMilkPrice = async (id: string | number, payload: Partial<MilkPricePayload>) => {
  const response = await api.put(`/update-milk-price/${id}/`, payload);
  return response.data;
};

export const deleteMilkPrice = async (id: string | number) => {
  const response = await api.delete(`/del-milk-price/${id}/`);
  return response.data;
};
