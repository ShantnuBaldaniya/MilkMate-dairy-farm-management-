import { api } from './api';

export interface AnimalPayload {
  name: string;
  breed: string;
  age: number;
  status: string;
  tag: string;
}

export const addAnimal = async (payload: AnimalPayload) => {
  const response = await api.post('/add-animal/', payload);
  return response.data;
};

export const getAnimals = async () => {
  const response = await api.get('/get-animals/');
  return response.data;
};

export const getAnimalById = async (id: string | number) => {
  const response = await api.get(`/get-animal/${id}/`);
  return response.data;
};

export const updateAnimal = async (id: string | number, payload: Partial<AnimalPayload>) => {
  const response = await api.put(`/update-animals/${id}/`, payload);
  return response.data;
};

export const deleteAnimal = async (id: string | number) => {
  const response = await api.delete(`/del-animals/${id}/`);
  return response.data;
};
