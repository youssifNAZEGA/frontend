import { api } from '@/shared/api/axios';
import { Product, ProductListResponse, ProductListParams } from '@/shared/types/catalog.types';

export const catalogService = {
  getProducts: (params?: ProductListParams) => {
    return api.get<ProductListResponse>('/products/', { params });
  },

  getProduct: (id: number) => {
    return api.get<Product>(`/products/${id}/`);
  },

  getBrands: () => {
    return api.get(`/brands/`).then((res: any) => res.data.results || res.data);
  },

  getCategories: () => {
    return api.get(`/categories/`).then((res: any) => res.data.results || res.data);
  },
};