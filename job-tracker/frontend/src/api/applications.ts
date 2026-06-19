import apiClient from './client';
import {
  Application,
  ApiResponse,
  PaginatedResponse,
  ApplicationFilters,
  CreateApplicationPayload,
  UpdateApplicationPayload,
} from '../types';

export const applicationsApi = {
  getAll: async (filters: ApplicationFilters = {}): Promise<PaginatedResponse<Application>> => {
    const params = new URLSearchParams();
    if (filters.status) params.set('status', filters.status);
    if (filters.search) params.set('search', filters.search);
    if (filters.page) params.set('page', String(filters.page));
    if (filters.limit) params.set('limit', String(filters.limit));

    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Application>>>(
      `/applications?${params.toString()}`
    );
    return data.data!;
  },

  getById: async (id: string): Promise<Application> => {
    const { data } = await apiClient.get<ApiResponse<Application>>(`/applications/${id}`);
    return data.data!;
  },

  create: async (payload: CreateApplicationPayload): Promise<Application> => {
    const { data } = await apiClient.post<ApiResponse<Application>>('/applications', payload);
    return data.data!;
  },

  update: async (id: string, payload: UpdateApplicationPayload): Promise<Application> => {
    const { data } = await apiClient.patch<ApiResponse<Application>>(
      `/applications/${id}`,
      payload
    );
    return data.data!;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/applications/${id}`);
  },
};
