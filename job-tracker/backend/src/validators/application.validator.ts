import { z } from 'zod';
import { JobType, ApplicationStatus } from '@prisma/client';

export const createApplicationSchema = z.object({
  company_name: z
    .string()
    .min(1, 'Company name is required')
    .max(255, 'Company name too long'),
  job_title: z
    .string()
    .min(1, 'Job title is required')
    .max(255, 'Job title too long'),
  job_type: z.nativeEnum(JobType, {
    errorMap: () => ({ message: 'Invalid job type' }),
  }),
  status: z
    .nativeEnum(ApplicationStatus, {
      errorMap: () => ({ message: 'Invalid status' }),
    })
    .optional()
    .default(ApplicationStatus.Applied),
  applied_date: z
    .string()
    .min(1, 'Applied date is required')
    .refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date format' }),
  notes: z.string().max(2000, 'Notes too long').optional(),
});

export const updateApplicationSchema = z.object({
  company_name: z
    .string()
    .min(1, 'Company name is required')
    .max(255, 'Company name too long')
    .optional(),
  job_title: z
    .string()
    .min(1, 'Job title is required')
    .max(255, 'Job title too long')
    .optional(),
  job_type: z
    .nativeEnum(JobType, {
      errorMap: () => ({ message: 'Invalid job type' }),
    })
    .optional(),
  status: z
    .nativeEnum(ApplicationStatus, {
      errorMap: () => ({ message: 'Invalid status' }),
    })
    .optional(),
  applied_date: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid date format' })
    .optional(),
  notes: z.string().max(2000, 'Notes too long').optional().nullable(),
});

export const applicationQuerySchema = z.object({
  status: z
    .nativeEnum(ApplicationStatus)
    .optional(),
  search: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().min(1, 'Page must be at least 1')),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(z.number().min(1).max(10000)),
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
export type ApplicationQuery = z.infer<typeof applicationQuerySchema>;
