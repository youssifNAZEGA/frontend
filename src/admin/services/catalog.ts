import { api } from '@/shared/api/axios';
import { Product, ProductListResponse, ProductListParams } from '@/shared/types/catalog.types';

export const catalogService = {
  getProducts: (params?: ProductListParams) => {
    return api.get<ProductListResponse>('/products/', { params });
  },

  getProduct: (id: number) => {
    return api.get<Product>(`/products/${id}/`);
  },

  createProduct: (data: Partial<Product>) => {
    return api.post<Product>('/products/', data);
  },

  updateProduct: (id: number, data: Partial<Product>) => {
    return api.patch<Product>(`/products/${id}/`, data);
  },

  deleteProduct: (id: number) => {
    return api.delete<void>(`/products/${id}/`);
  },
};
