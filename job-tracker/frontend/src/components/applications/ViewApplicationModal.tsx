import { Application } from '../../types';
import { Modal } from '../ui/Modal';
import { StatusBadge, JobTypeBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils';

interface ViewApplicationModalProps {
  application: Application | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (app: Application) => void;
}

export function ViewApplicationModal({ application, isOpen, onClose, onEdit }: ViewApplicationModalProps) {
  if (!application) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Application Details" size="md">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{application.company_name}</h3>
            <p className="text-gray-500 mt-0.5">{application.job_title}</p>
          </div>
          <StatusBadge status={application.status} />
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-4">
          <DetailItem label="Job Type">
            <JobTypeBadge jobType={application.job_type} />
          </DetailItem>
          <DetailItem label="Applied On">
            <span className="text-sm text-gray-700 font-mono">
              {formatDate(application.applied_date)}
            </span>
          </DetailItem>
          <DetailItem label="Created">
            <span className="text-sm text-gray-500">{formatDate(application.created_at)}</span>
          </DetailItem>
          <DetailItem label="Last Updated">
            <span className="text-sm text-gray-500">{formatDate(application.updated_at)}</span>
          </DetailItem>
        </div>

        {/* Notes */}
        {application.notes && (
          <div>
            <p className="label">Notes</p>
            <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed border border-gray-100">
              {application.notes}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button
            onClick={() => { onClose(); onEdit(application); }}
            className="flex-1"
          >
            Edit Application
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function DetailItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</p>
      {children}
    </div>
  );
}
