import { api } from '@/shared/api/axios';
import { Product, ProductListResponse, ProductListParams } from '@/shared/types/catalog.types';

export interface Brand {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  is_active: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  parent_id: number | null;
  is_active: boolean;
  children?: Category[];
}

export interface Country {
  id: number;
  name: string;
  code: string;
  is_active: boolean;
}

export interface Attribute {
  id: number;
  name: string;
  is_active: boolean;
}

export interface AttributeValue {
  id: number;
  attribute: number;
  attribute_name: string;
  value: string;
}

export interface ProductVariant {
  id: number;
  product: number;
  sku: string;
  price: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  attributes?: Array<{
    attribute_id: number;
    attribute: string;
    attribute_value_id: number;
    value: string;
  }>;
}

export interface Stock {
  id: number;
  variant: number;
  variant_sku: string;
  quantity: number;
  reserved_quantity: number;
  minimum_quantity: number;
  available_quantity: number;
  updated_at: string;
}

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

  updateProduct: (id: number, data: any) => {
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

  // Variantes
  getVariants: (productId: number) => {
    return api.get<ProductVariant[]>(`/product-variants/?product=${productId}`);
  },

  createVariant: (data: Partial<ProductVariant>) => {
    return api.post<ProductVariant>('/product-variants/', data);
  },

  updateVariant: (id: number, data: Partial<ProductVariant>) => {
    return api.patch<ProductVariant>(`/product-variants/${id}/`, data);
  },

  deleteVariant: (id: number) => {
    return api.delete<void>(`/product-variants/${id}/`);
  },

  // Attributs et valeurs d'attributs
  getAttributes: () => {
    return api.get<Attribute[]>('/attributes/').then((res) => ({
      data: extractList<Attribute>(res),
    }));
  },

  getAttributeValues: (attributeId: number) => {
    return api.get<AttributeValue[]>(`/attribute-values/?attribute=${attributeId}`).then((res) => ({
      data: extractList<AttributeValue>(res),
    }));
  },

  // Stocks
  getStocks: () => {
    return api.get<Stock[]>('/stocks/').then((res) => ({
      data: extractList<Stock>(res),
    }));
  },

  getStock: (id: number) => {
    return api.get<Stock>(`/stocks/${id}/`);
  },

  updateStock: (id: number, data: Partial<Stock>) => {
    return api.patch<Stock>(`/stocks/${id}/`, data);
  },
};
