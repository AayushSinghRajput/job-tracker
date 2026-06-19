import { useNavigate, useParams } from 'react-router-dom';
import { useApplication, useUpdateApplication } from '../hooks/useApplications';
import { ApplicationForm } from '../components/applications/ApplicationForm';
import { ApplicationFormValues } from '../utils/schemas';
import { Button } from '../components/ui/Button';
import { CardSkeleton } from '../components/ui/Skeleton';

export function EditApplicationPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: application, isLoading, isError } = useApplication(id ?? '');
  const updateMutation = useUpdateApplication();

  const handleSubmit = (values: ApplicationFormValues) => {
    if (!id) return;
    updateMutation.mutate(
      { id, payload: { ...values, notes: values.notes ?? undefined } },
      { onSuccess: () => navigate('/') }
    );
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate('/')}
        className="mb-6 -ml-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Dashboard
      </Button>

      {isLoading ? (
        <CardSkeleton />
      ) : isError || !application ? (
        <div className="card p-10 text-center">
          <p className="text-gray-500 mb-4">Application not found.</p>
          <Button variant="secondary" onClick={() => navigate('/')}>Go Back</Button>
        </div>
      ) : (
        <div className="card p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-gray-900">Edit Application</h1>
            <p className="text-sm text-gray-500 mt-1">
              {application.company_name} — {application.job_title}
            </p>
          </div>
          <ApplicationForm
            application={application}
            onSubmit={handleSubmit}
            isLoading={updateMutation.isPending}
            submitLabel="Save Changes"
          />
        </div>
      )}
    </div>
  );
}
