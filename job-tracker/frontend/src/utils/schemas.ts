import { z } from 'zod';

export const applicationFormSchema = z.object({
  company_name: z.string().min(1, 'Company name is required').max(255),
  job_title: z.string().min(1, 'Job title is required').max(255),
  job_type: z.enum(['Internship', 'FullTime', 'PartTime'], {
    errorMap: () => ({ message: 'Select a valid job type' }),
  }),
  status: z.enum(['Applied', 'Interviewing', 'Offer', 'Rejected'], {
    errorMap: () => ({ message: 'Select a valid status' }),
  }),
  applied_date: z.string().min(1, 'Applied date is required'),
  notes: z.string().max(2000, 'Notes too long').optional(),
});

export type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
