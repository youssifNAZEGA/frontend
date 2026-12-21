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

export interface Country {
  id: number;
  name: string;
  code: string;
  is_active: boolean;
}

export interface Attribute {
  id: number;
  name: string;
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
  stock?: {
    quantity: number;
    reserved_quantity: number;
    minimum_quantity: number;
    available_quantity: number;
  };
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

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  base_price: string;
  weight_grams: number;
  brand: Brand | null;
  brand_id: number | null;
  categories: Category[];
  available_countries: Country[];
  images: {
    id: number;
    image_url: string;
    alt_text: string | null;
    is_primary: boolean;
  }[];
  variants: ProductVariant[];
  is_active: boolean;
  is_archived: boolean;
  in_stock: boolean;
  price_min: string;
  price_max: string;
  has_promotion: boolean;
  discount_percentage: string;
  price_min_after_discount: string;
  price_max_after_discount: string;
  average_rating: string;
  review_count: number;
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
