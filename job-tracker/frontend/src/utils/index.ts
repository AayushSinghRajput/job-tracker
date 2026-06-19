import { clsx, type ClassValue } from 'clsx';
import { format, parseISO } from 'date-fns';
import { ApplicationStatus, JobType } from '../types';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy');
  } catch {
    return dateStr;
  }
}

export function formatDateInput(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'yyyy-MM-dd');
  } catch {
    return dateStr;
  }
}

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  Applied: 'Applied',
  Interviewing: 'Interviewing',
  Offer: 'Offer',
  Rejected: 'Rejected',
};

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  Applied: 'bg-blue-50 text-blue-700 border border-blue-200',
  Interviewing: 'bg-amber-50 text-amber-700 border border-amber-200',
  Offer: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Rejected: 'bg-red-50 text-red-700 border border-red-200',
};

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  Internship: 'Internship',
  FullTime: 'Full-time',
  PartTime: 'Part-time',
};

export const JOB_TYPE_COLORS: Record<JobType, string> = {
  Internship: 'bg-purple-50 text-purple-700 border border-purple-200',
  FullTime: 'bg-gray-50 text-gray-700 border border-gray-200',
  PartTime: 'bg-orange-50 text-orange-700 border border-orange-200',
};
