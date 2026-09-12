import { api } from './api';

export interface ProductSalePayload {
  product: string;
  quantity: number;
  total: number;
  sold_at: string;
}

export interface CustomerMilkSalePayload {
  customer: string;
  liters: number;
  price_per_liter: number;
  sold_at: string;
}

export const addProductSale = async (payload: ProductSalePayload) => {
  const response = await api.post('/add-product-sale/', payload);
  return response.data;
};

export const getProductSales = async () => {
  const response = await api.get('/get-product-sale/');
  return response.data;
};

export const getProductSaleById = async (id: string | number) => {
  const response = await api.get(`/get-product-sale/${id}/`);
  return response.data;
};

export const updateProductSale = async (id: string | number, payload: Partial<ProductSalePayload>) => {
  const response = await api.put(`/update-product-sale/${id}/`, payload);
  return response.data;
};

export const deleteProductSale = async (id: string | number) => {
  const response = await api.delete(`/del-product-sale/${id}/`);
  return response.data;
};

export const addCustomerMilkSale = async (payload: CustomerMilkSalePayload) => {
  const response = await api.post('/add-customer-milk/', payload);
  return response.data;
};

export const getCustomerMilkSales = async () => {
  const response = await api.get('/get-customer-milk/');
  return response.data;
};
