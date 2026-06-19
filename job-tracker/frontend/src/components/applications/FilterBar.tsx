import { useRef } from 'react';
import { ApplicationStatus } from '../../types';
import { cn } from '../../utils';

const STATUS_OPTIONS: { value: ApplicationStatus | ''; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'Applied', label: 'Applied' },
  { value: 'Interviewing', label: 'Interviewing' },
  { value: 'Offer', label: 'Offer' },
  { value: 'Rejected', label: 'Rejected' },
];

interface FilterBarProps {
  search: string;
  status: ApplicationStatus | undefined;
  onSearchChange: (val: string) => void;
  onStatusChange: (val: ApplicationStatus | undefined) => void;
  total?: number;
}

export function FilterBar({ search, status, onSearchChange, onStatusChange, total }: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search company or job title…"
          className="input pl-9 pr-9 w-full"
        />
        {search && (
          <button
            onClick={() => { onSearchChange(''); inputRef.current?.focus(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Status filter */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_OPTIONS.map(({ value, label }) => {
          const isActive = (value === '' && !status) || status === value;
          return (
            <button
              key={value || 'all'}
              onClick={() => onStatusChange(value === '' ? undefined : (value as ApplicationStatus))}
              className={cn(
                'px-3 py-2 rounded-lg text-sm font-medium border transition-all whitespace-nowrap',
                isActive
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              )}
            >
              {label}
              {value === '' && total !== undefined && (
                <span className={cn('ml-1.5 text-xs', isActive ? 'opacity-80' : 'text-gray-400')}>
                  {total}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
