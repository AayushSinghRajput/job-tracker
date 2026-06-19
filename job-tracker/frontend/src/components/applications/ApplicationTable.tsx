import { Application } from '../../types';
import { ApplicationRow } from './ApplicationRow';
import { TableSkeleton } from '../ui/Skeleton';
import { EmptyState } from '../ui/EmptyState';
import { Pagination } from '../ui/Pagination';
import { PaginationMeta } from '../../types';

interface ApplicationTableProps {
  applications: Application[];
  pagination?: PaginationMeta;
  isLoading: boolean;
  onView: (app: Application) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
  onPageChange: (page: number) => void;
  onAddNew: () => void;
  hasFilters: boolean;
}

export function ApplicationTable({
  applications,
  pagination,
  isLoading,
  onView,
  onEdit,
  onDelete,
  onPageChange,
  onAddNew,
  hasFilters,
}: ApplicationTableProps) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/60">
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Company / Role
              </th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Applied
              </th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {isLoading ? (
              <tr>
                <td colSpan={5}>
                  <TableSkeleton rows={6} />
                </td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState
                    title={hasFilters ? 'No matching applications' : 'No applications yet'}
                    description={
                      hasFilters
                        ? 'Try adjusting your search or filter to find what you\'re looking for.'
                        : 'Start tracking your job search by adding your first application.'
                    }
                    action={
                      !hasFilters
                        ? { label: 'Add Application', onClick: onAddNew }
                        : undefined
                    }
                  />
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <ApplicationRow
                  key={app.id}
                  application={app}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      {pagination && !isLoading && applications.length > 0 && (
        <Pagination pagination={pagination} onPageChange={onPageChange} />
      )}
    </div>
  );
}
