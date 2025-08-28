// User types
export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string;
  company_name?: string;
  phone?: string;
  website?: string;
  is_active: boolean;
}

export interface UserCreate {
  email: string;
  username: string;
  full_name: string;
  password: string;
  company_name?: string;
  phone?: string;
  website?: string;
}

export interface AuthToken {
  access_token: string;
  token_type: string;
  user: User;
}

// Product types
export interface Product {
  id: number;
  name: string;
  category: string;
  price?: number;
  currency: string;
  short_description?: string;
  long_description?: string;
  features?: string[];
  specifications?: Record<string, any>;
  main_image_url?: string;
  gallery_images?: string[];
  tags?: string[];
  target_audience?: string;
  brand?: string;
  is_active: boolean;
  in_stock: boolean;
  stock_quantity?: number;
  created_at: string;
  updated_at?: string;
}

export interface ProductCreate {
  name: string;
  category: string;
  price?: number;
  currency?: string;
  short_description?: string;
  long_description?: string;
  features?: string[];
  specifications?: Record<string, any>;
  main_image_url?: string;
  gallery_images?: string[];
  tags?: string[];
  target_audience?: string;
  brand?: string;
  in_stock?: boolean;
  stock_quantity?: number;
}

// Content types
export interface GeneratedContent {
  id: number;
  content_type: string;
  title?: string;
  content: string;
  language: string;
  tone: string;
  keywords?: string[];
  target_platform?: string;
  is_approved: boolean;
  is_published: boolean;
  scheduled_date?: string;
  created_at: string;
  product_id: number;
}

export interface ContentGenerationRequest {
  product_id: number;
  content_type: 'description' | 'social_post' | 'email' | 'seo_keywords';
  platform?: 'facebook' | 'instagram' | 'twitter' | 'linkedin';
  tone?: 'professional' | 'casual' | 'friendly' | 'engaging';
  language?: string;
  additional_instructions?: string;
}

// Calendar types
export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  html_link: string;
}

export interface CalendarEventRequest {
  title: string;
  description: string;
  start_time: Date;
  duration_minutes?: number;
  calendar_id?: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  status: number;
}

// Statistics types
export interface ProductStats {
  total_products: number;
  active_products: number;
  in_stock_products: number;
  categories_count: number;
  inactive_products: number;
  out_of_stock_products: number;
}

export interface ContentStats {
  total_content: number;
  approved_content: number;
  published_content: number;
  pending_approval: number;
  content_by_type: Record<string, number>;
}

// UI types
export interface SelectOption {
  value: string;
  label: string;
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

export interface PaginationInfo {
  current_page: number;
  total_pages: number;
  total_items: number;
  items_per_page: number;
}