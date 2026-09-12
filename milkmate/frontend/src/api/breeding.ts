import { api } from './api';

export interface BreedingPayload {
  mother: string;
  partner: string;
  status: string;
  expected_calving: string;
}

export const addBreeding = async (payload: BreedingPayload) => {
  const response = await api.post('/add-breeding/', payload);
  return response.data;
};

export const getBreedings = async () => {
  const response = await api.get('/get-breeding/');
  return response.data;
};

export const getBreedingById = async (id: string | number) => {
  const response = await api.get(`/get-breeding/${id}/`);
  return response.data;
};

export const updateBreeding = async (id: string | number, payload: Partial<BreedingPayload>) => {
  const response = await api.put(`/update-breeding/${id}/`, payload);
  return response.data;
};

export const deleteBreeding = async (id: string | number) => {
  const response = await api.delete(`/del-breeding/${id}/`);
  return response.data;
};
