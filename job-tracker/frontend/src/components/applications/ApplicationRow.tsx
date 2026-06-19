import { Application } from '../../types';
import { StatusBadge, JobTypeBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils';

interface ApplicationRowProps {
  application: Application;
  onView: (app: Application) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}

export function ApplicationRow({ application, onView, onEdit, onDelete }: ApplicationRowProps) {
  return (
    <tr className="hover:bg-gray-50 transition-colors group">
      <td className="px-6 py-4">
        <div>
          <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
            {application.company_name}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">{application.job_title}</p>
        </div>
      </td>
      <td className="px-4 py-4">
        <JobTypeBadge jobType={application.job_type} />
      </td>
      <td className="px-4 py-4">
        <StatusBadge status={application.status} />
      </td>
      <td className="px-4 py-4">
        <span className="text-sm text-gray-500 font-mono">
          {formatDate(application.applied_date)}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(application)}
            aria-label="View application"
          >
            View
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEdit(application)}
            aria-label="Edit application"
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(application)}
            aria-label="Delete application"
          >
            Delete
          </Button>
        </div>
      </td>
    </tr>
  );
}
