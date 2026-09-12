import { api } from './api';

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access: string;
  refresh?: string;
}

export const loginRequest = async (payload: LoginPayload) => {
  const response = await api.post<AuthResponse>('/login/', payload);
  return response.data;
};

export const registerRequest = async (payload: RegisterPayload) => {
  const response = await api.post<AuthResponse>('/register/', payload);
  return response.data;
};
