import { api } from '@/shared/api/axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone: string | null;
    roles: string[];
    permissions: string[];
  };
}

export interface UserProfile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string | null;
  roles: string[];
  permissions: string[];
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
}

export const authService = {
  login: (credentials: LoginCredentials) => {
    return api.post<AuthResponse>('/accounts/login/', credentials);
  },

  register: (data: RegisterData) => {
    return api.post('/accounts/register/', data);
  },

  logout: () => {
    return api.post('/accounts/logout/', {});
  },

  getMe: () => {
    return api.get<UserProfile>('/accounts/me/');
  },
};
