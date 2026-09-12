import { api } from './api';

export const getTotalMilk = async () => {
  const response = await api.get('/total-milk/');
  return response.data;
};

export const getTotalSaleMilk = async () => {
  const response = await api.get('/total-sale-milk/');
  return response.data;
};

export const getTotalProductSale = async () => {
  const response = await api.get('/total-product-sale/');
  return response.data;
};

export const getTotalExpense = async () => {
  const response = await api.get('/total-expense/');
  return response.data;
};

export const getTotalIncome = async () => {
  const response = await api.get('/total-income/');
  return response.data;
};

export const getProfit = async () => {
  const response = await api.get('/profit/');
  return response.data;
};

export const getReportOverview = async () => {
  const response = await api.get('/report/');
  return response.data;
};
