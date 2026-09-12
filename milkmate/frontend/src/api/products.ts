import { api } from './api';

export interface ProductPayload {
  name: string;
  sku: string;
  stock: number;
  price: number;
}

export const addProduct = async (payload: ProductPayload) => {
  const response = await api.post('/add-products/', payload);
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get('/get-products/');
  return response.data;
};

export const updateProduct = async (id: string | number, payload: Partial<ProductPayload>) => {
  const response = await api.put(`/update-products/${id}/`, payload);
  return response.data;
};

export const deleteProduct = async (id: string | number) => {
  const response = await api.delete(`/del-products/${id}/`);
  return response.data;
};
