import { cn } from '../../utils';
import { ApplicationStatus, JobType } from '../../types';
import { STATUS_COLORS, STATUS_LABELS, JOB_TYPE_COLORS, JOB_TYPE_LABELS } from '../../utils';

interface BadgeProps {
  className?: string;
  children: React.ReactNode;
}

export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <Badge className={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Badge>
  );
}

export function JobTypeBadge({ jobType }: { jobType: JobType }) {
  return (
    <Badge className={JOB_TYPE_COLORS[jobType]}>{JOB_TYPE_LABELS[jobType]}</Badge>
  );
}
