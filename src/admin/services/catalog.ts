import { api } from '@/shared/api/axios';
import { Product, ProductListResponse, ProductListParams } from '@/shared/types/catalog.types';

export interface Brand {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
}

export interface Country {
  id: number;
  name: string;
  code: string;
  is_active: boolean;
}

// Helper pour extraire les résultats d'une réponse paginée ou directe
const extractList = <T>(res: any): T[] => {
  if (res.data && Array.isArray(res.data.results)) {
    return res.data.results;
  }
  if (Array.isArray(res.data)) {
    return res.data;
  }
  return [];
};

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

  getBrands: () => {
    return api.get<Brand[]>('/brands/').then((res) => ({
      data: extractList<Brand>(res),
    }));
  },

  getCategories: () => {
    return api.get<Category[]>('/categories/').then((res) => ({
      data: extractList<Category>(res),
    }));
  },

  getCountries: () => {
    return api.get<Country[]>('/countries/').then((res) => ({
      data: extractList<Country>(res),
    }));
  },
};
