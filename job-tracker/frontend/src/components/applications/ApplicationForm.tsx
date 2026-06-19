import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applicationFormSchema, ApplicationFormValues } from '../../utils/schemas';
import { Field, Input, Select, Textarea } from '../ui/FormField';
import { Button } from '../ui/Button';
import { Application } from '../../types';
import { formatDateInput } from '../../utils';

interface ApplicationFormProps {
  defaultValues?: Partial<ApplicationFormValues>;
  onSubmit: (values: ApplicationFormValues) => void;
  isLoading?: boolean;
  submitLabel?: string;
  application?: Application;
}

export function ApplicationForm({
  defaultValues,
  onSubmit,
  isLoading = false,
  submitLabel = 'Save Application',
  application,
}: ApplicationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      company_name: application?.company_name ?? '',
      job_title: application?.job_title ?? '',
      job_type: application?.job_type ?? 'FullTime',
      status: application?.status ?? 'Applied',
      applied_date: application?.applied_date
        ? formatDateInput(application.applied_date)
        : '',
      notes: application?.notes ?? '',
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Company Name" error={errors.company_name?.message} required>
          <Input
            {...register('company_name')}
            placeholder="e.g. Google"
            error={!!errors.company_name}
          />
        </Field>

        <Field label="Job Title" error={errors.job_title?.message} required>
          <Input
            {...register('job_title')}
            placeholder="e.g. Software Engineer"
            error={!!errors.job_title}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Job Type" error={errors.job_type?.message} required>
          <Select {...register('job_type')} error={!!errors.job_type}>
            <option value="FullTime">Full-time</option>
            <option value="PartTime">Part-time</option>
            <option value="Internship">Internship</option>
          </Select>
        </Field>

        <Field label="Status" error={errors.status?.message} required>
          <Select {...register('status')} error={!!errors.status}>
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </Select>
        </Field>
      </div>

      <Field label="Applied Date" error={errors.applied_date?.message} required>
        <Input
          {...register('applied_date')}
          type="date"
          error={!!errors.applied_date}
        />
      </Field>

      <Field label="Notes" error={errors.notes?.message} hint="Optional — add any details about the role or your application.">
        <Textarea
          {...register('notes')}
          placeholder="Notes about the role, interview process, referrals..."
          rows={4}
          error={!!errors.notes}
        />
      </Field>

      <div className="pt-1">
        <Button type="submit" loading={isLoading} className="w-full">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
