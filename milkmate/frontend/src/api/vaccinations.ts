import { api } from './api';

export interface VaccinationPayload {
  animal: string;
  vaccine: string;
  due_date: string;
  status: string;
}

export const addVaccination = async (payload: VaccinationPayload) => {
  const response = await api.post('/add-vaccinations/', payload);
  return response.data;
};

export const getVaccinations = async () => {
  const response = await api.get('/get-vaccinations/');
  return response.data;
};

export const getVaccinationById = async (id: string | number) => {
  const response = await api.get(`/get-vaccinations/${id}/`);
  return response.data;
};

export const updateVaccination = async (id: string | number, payload: Partial<VaccinationPayload>) => {
  const response = await api.put(`/update-vaccinations/${id}/`, payload);
  return response.data;
};

export const deleteVaccination = async (id: string | number) => {
  const response = await api.delete(`/del-vaccinations/${id}/`);
  return response.data;
};
