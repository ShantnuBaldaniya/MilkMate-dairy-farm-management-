import { api } from './api';

export interface CalfPayload {
  name: string;
  age: number;
  mother: string;
  status: string;
}

export const addCalf = async (payload: CalfPayload) => {
  const response = await api.post('/add-calf/', payload);
  return response.data;
};

export const getCalves = async () => {
  const response = await api.get('/get-calf/');
  return response.data;
};

export const getCalfById = async (id: string | number) => {
  const response = await api.get(`/get-calf/${id}/`);
  return response.data;
};

export const updateCalf = async (id: string | number, payload: Partial<CalfPayload>) => {
  const response = await api.put(`/update-calf/${id}/`, payload);
  return response.data;
};

export const deleteCalf = async (id: string | number) => {
  const response = await api.delete(`/del-calf/${id}/`);
  return response.data;
};
