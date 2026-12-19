export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  parent_id: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  base_price: string;
  weight_grams: number;
  brand: Brand | null;
  brand_id: number | null;
  is_active: boolean;
  is_archived: boolean;
  categories: Category[];
  images: {
    id: number;
    image_url: string;
    alt_text: string | null;
    is_primary: boolean;
    created_at: string;
  }[];
  variants: {
    id: number;
    sku: string;
    price: string;
    is_active: boolean;
    stock: {
      id: number;
      quantity: number;
      reserved_quantity: number;
    } | null;
  }[];
  created_at: string;
  updated_at: string;
}

export interface ProductListParams {
  search?: string;
  category?: number;
  brand?: number;
  is_active?: boolean;
  ordering?: string;
  page?: number;
  page_size?: number;
}

export interface ProductListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}
