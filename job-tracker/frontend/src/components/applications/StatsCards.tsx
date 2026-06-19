import { Application, ApplicationStatus } from '../../types';
import { Skeleton } from '../ui/Skeleton';

interface StatsCardsProps {
  applications: Application[];
  isLoading: boolean;
  onFilterStatus: (status: ApplicationStatus | undefined) => void;
  activeStatus?: ApplicationStatus;
}

const STATS: { status: ApplicationStatus; label: string; color: string; bg: string; icon: string }[] = [
  { status: 'Applied',      label: 'Applied',      color: 'text-blue-600',    bg: 'bg-blue-50',    icon: '📨' },
  { status: 'Interviewing', label: 'Interviewing', color: 'text-amber-600',   bg: 'bg-amber-50',   icon: '🎙️' },
  { status: 'Offer',        label: 'Offers',        color: 'text-emerald-600', bg: 'bg-emerald-50', icon: '🎉' },
  { status: 'Rejected',     label: 'Rejected',     color: 'text-red-600',     bg: 'bg-red-50',     icon: '❌' },
];

export function StatsCards({ applications, isLoading, onFilterStatus, activeStatus }: StatsCardsProps) {
  const counts = applications.reduce<Record<ApplicationStatus, number>>(
    (acc, app) => { acc[app.status] = (acc[app.status] ?? 0) + 1; return acc; },
    { Applied: 0, Interviewing: 0, Offer: 0, Rejected: 0 }
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-5 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-12" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map(({ status, label, color, bg, icon }) => {
        const isActive = activeStatus === status;
        return (
          <button
            key={status}
            onClick={() => onFilterStatus(isActive ? undefined : status)}
            className={`card p-5 text-left transition-all duration-150 hover:shadow-md active:scale-[0.98] ${
              isActive ? 'ring-2 ring-brand-500 shadow-md' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">{label}</span>
              <span className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center text-base`}>
                {icon}
              </span>
            </div>
            <p className={`text-3xl font-bold ${color}`}>{counts[status]}</p>
          </button>
        );
      })}
    </div>
  );
}
