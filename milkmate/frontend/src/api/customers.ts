import { api } from './api';

export interface CustomerPayload {
  name: string;
  phone: string;
  address: string;
  email?: string;
}

export const addCustomer = async (payload: CustomerPayload) => {
  const response = await api.post('/add-customers/', payload);
  return response.data;
};

export const getCustomers = async () => {
  const response = await api.get('/get-customers/');
  return response.data;
};

export const getCustomerById = async (id: string | number) => {
  const response = await api.get(`/get-customers/${id}/`);
  return response.data;
};

export const updateCustomer = async (id: string | number, payload: Partial<CustomerPayload>) => {
  const response = await api.put(`/update-customers/${id}/`, payload);
  return response.data;
};

export const deleteCustomer = async (id: string | number) => {
  const response = await api.delete(`/del-customers/${id}/`);
  return response.data;
};
