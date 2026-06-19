import { useNavigate } from 'react-router-dom';
import { ApplicationForm } from '../components/applications/ApplicationForm';
import { useCreateApplication } from '../hooks/useApplications';
import { ApplicationFormValues } from '../utils/schemas';
import { Button } from '../components/ui/Button';

export function AddApplicationPage() {
  const navigate = useNavigate();
  const createMutation = useCreateApplication();

  const handleSubmit = (values: ApplicationFormValues) => {
    createMutation.mutate(
      { ...values, notes: values.notes ?? undefined },
      { onSuccess: () => navigate('/') }
    );
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Back */}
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

      <div className="card p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">Add Application</h1>
          <p className="text-sm text-gray-500 mt-1">Track a new job application</p>
        </div>
        <ApplicationForm
          onSubmit={handleSubmit}
          isLoading={createMutation.isPending}
          submitLabel="Add Application"
        />
      </div>
    </div>
  );
}
