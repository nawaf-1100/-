import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { AuthToken, User, Product, ProductCreate, GeneratedContent, ContentGenerationRequest } from '@/types';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.clearAuthToken();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  private setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  private clearAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
    }
  }

  // Auth methods
  async login(username: string, password: string): Promise<AuthToken> {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    const response = await this.client.post<AuthToken>('/api/v1/auth/login', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    this.setAuthToken(response.data.access_token);
    if (typeof window !== 'undefined') {
      localStorage.setItem('user_data', JSON.stringify(response.data.user));
    }

    return response.data;
  }

  async register(userData: {
    email: string;
    username: string;
    full_name: string;
    password: string;
    company_name?: string;
    phone?: string;
    website?: string;
  }): Promise<AuthToken> {
    const response = await this.client.post<AuthToken>('/api/v1/auth/register', userData);

    this.setAuthToken(response.data.access_token);
    if (typeof window !== 'undefined') {
      localStorage.setItem('user_data', JSON.stringify(response.data.user));
    }

    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<User>('/api/v1/auth/me');
    return response.data;
  }

  logout(): void {
    this.clearAuthToken();
  }

  // Products methods
  async getProducts(params?: {
    skip?: number;
    limit?: number;
    category?: string;
    is_active?: boolean;
  }): Promise<Product[]> {
    const response = await this.client.get<Product[]>('/api/v1/products/', { params });
    return response.data;
  }

  async getProduct(id: number): Promise<Product> {
    const response = await this.client.get<Product>(`/api/v1/products/${id}`);
    return response.data;
  }

  async createProduct(product: ProductCreate): Promise<Product> {
    const response = await this.client.post<Product>('/api/v1/products/', product);
    return response.data;
  }

  async updateProduct(id: number, product: Partial<ProductCreate>): Promise<Product> {
    const response = await this.client.put<Product>(`/api/v1/products/${id}`, product);
    return response.data;
  }

  async deleteProduct(id: number): Promise<void> {
    await this.client.delete(`/api/v1/products/${id}`);
  }

  async getProductCategories(): Promise<string[]> {
    const response = await this.client.get<string[]>('/api/v1/products/categories/list');
    return response.data;
  }

  async getProductStats(): Promise<{
    total_products: number;
    active_products: number;
    in_stock_products: number;
    categories_count: number;
    inactive_products: number;
    out_of_stock_products: number;
  }> {
    const response = await this.client.get('/api/v1/products/stats/overview');
    return response.data;
  }

  // Content generation methods
  async generateContent(request: ContentGenerationRequest): Promise<GeneratedContent> {
    const response = await this.client.post<GeneratedContent>('/api/v1/content/generate', request);
    return response.data;
  }

  async generateBulkContent(request: {
    product_ids: number[];
    content_types: string[];
    tone?: string;
    language?: string;
  }): Promise<{
    message: string;
    results: any[];
    errors: string[];
    total_generated: number;
    total_errors: number;
  }> {
    const response = await this.client.post('/api/v1/content/generate-bulk', request);
    return response.data;
  }

  async getContentList(params?: {
    skip?: number;
    limit?: number;
    content_type?: string;
    product_id?: number;
    is_approved?: boolean;
  }): Promise<GeneratedContent[]> {
    const response = await this.client.get<GeneratedContent[]>('/api/v1/content/', { params });
    return response.data;
  }

  async getContent(id: number): Promise<GeneratedContent> {
    const response = await this.client.get<GeneratedContent>(`/api/v1/content/${id}`);
    return response.data;
  }

  async updateContent(id: number, updates: {
    title?: string;
    content?: string;
    is_approved?: boolean;
    is_published?: boolean;
    scheduled_date?: string;
  }): Promise<GeneratedContent> {
    const response = await this.client.put<GeneratedContent>(`/api/v1/content/${id}`, updates);
    return response.data;
  }

  async deleteContent(id: number): Promise<void> {
    await this.client.delete(`/api/v1/content/${id}`);
  }

  async getContentStats(): Promise<{
    total_content: number;
    approved_content: number;
    published_content: number;
    pending_approval: number;
    content_by_type: Record<string, number>;
  }> {
    const response = await this.client.get('/api/v1/content/stats/overview');
    return response.data;
  }

  // Calendar integration methods
  async createCalendarEvent(event: {
    title: string;
    description: string;
    start_time: string;
    duration_minutes?: number;
    calendar_id?: string;
  }): Promise<{
    event_id: string;
    html_link: string;
    status: string;
  }> {
    const response = await this.client.post('/api/v1/calendar/create-event', event);
    return response.data;
  }

  async scheduleSocialPosts(request: {
    content_ids: number[];
    start_date: string;
    calendar_id?: string;
  }): Promise<{
    message: string;
    scheduled_events: any[];
  }> {
    const response = await this.client.post('/api/v1/calendar/schedule-social-posts', request);
    return response.data;
  }

  async createContentCalendar(request: {
    product_ids: number[];
    start_date: string;
    calendar_id?: string;
  }): Promise<{
    calendar_name: string;
    events: any[];
    summary: any;
  }> {
    const response = await this.client.post('/api/v1/calendar/create-content-calendar', request);
    return response.data;
  }

  async getUpcomingEvents(params?: {
    days_ahead?: number;
    calendar_id?: string;
  }): Promise<{
    events: any[];
    total_events: number;
    days_ahead: number;
  }> {
    const response = await this.client.get('/api/v1/calendar/upcoming-events', { params });
    return response.data;
  }

  async deleteCalendarEvent(eventId: string, calendarId?: string): Promise<void> {
    await this.client.delete(`/api/v1/calendar/event/${eventId}`, {
      params: { calendar_id: calendarId || 'primary' }
    });
  }

  async scheduleContent(contentId: number, scheduledTime: string, calendarId?: string): Promise<{
    message: string;
    event_id: string;
    html_link: string;
    scheduled_time: string;
  }> {
    const response = await this.client.post(`/api/v1/calendar/schedule-content/${contentId}`, {
      scheduled_time: scheduledTime,
      calendar_id: calendarId || 'primary'
    });
    return response.data;
  }

  async getCalendarStatus(): Promise<{
    calendar_service_available: boolean;
    message: string;
  }> {
    const response = await this.client.get('/api/v1/calendar/calendar-status');
    return response.data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;