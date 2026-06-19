import { JobType, ApplicationStatus } from '@prisma/client';

export interface Application {
  id: string;
  company_name: string;
  job_title: string;
  job_type: JobType;
  status: ApplicationStatus;
  applied_date: Date;
  notes?: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateApplicationInput {
  company_name: string;
  job_title: string;
  job_type: JobType;
  status?: ApplicationStatus;
  applied_date: string | Date;
  notes?: string;
}

export interface UpdateApplicationInput {
  company_name?: string;
  job_title?: string;
  job_type?: JobType;
  status?: ApplicationStatus;
  applied_date?: string | Date;
  notes?: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface ApplicationFilters extends PaginationQuery {
  status?: ApplicationStatus;
  search?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface AppError extends Error {
  statusCode: number;
  errors?: Record<string, string[]>;
}
