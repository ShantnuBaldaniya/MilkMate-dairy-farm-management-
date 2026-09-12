import { api } from './api';

export interface ExpenseCategoryPayload {
  name: string;
  description?: string;
}

export interface ExpensePayload {
  category: number | string;
  amount: number;
  date: string;
  description: string;
}

export const addExpenseCategory = async (payload: ExpenseCategoryPayload) => {
  const response = await api.post('/add-expense-category/', payload);
  return response.data;
};

export const getExpenseCategories = async () => {
  const response = await api.get('/get-expense-category/');
  return response.data;
};

export const addExpense = async (payload: ExpensePayload) => {
  const response = await api.post('/add-expenses/', payload);
  return response.data;
};

export const getExpenses = async () => {
  const response = await api.get('/get-expenses/');
  return response.data;
};

export const getExpenseById = async (id: string | number) => {
  const response = await api.get(`/get-expenses/${id}/`);
  return response.data;
};

export const updateExpense = async (id: string | number, payload: Partial<ExpensePayload>) => {
  const response = await api.put(`/expenses/${id}/`, payload);
  return response.data;
};

export const deleteExpense = async (id: string | number) => {
  const response = await api.delete(`/expenses/${id}/`);
  return response.data;
};
