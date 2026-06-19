import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Application, ApplicationStatus } from '../types';
import { useApplications, useDeleteApplication } from '../hooks/useApplications';
import { useDebounce } from '../hooks/useDebounce';
import { ApplicationTable } from '../components/applications/ApplicationTable';
import { StatsCards } from '../components/applications/StatsCards';
import { FilterBar } from '../components/applications/FilterBar';
import { ViewApplicationModal } from '../components/applications/ViewApplicationModal';
import { ConfirmDeleteModal } from '../components/ui/ConfirmDeleteModal';
import { Button } from '../components/ui/Button';

export function DashboardPage() {
  const navigate = useNavigate();

  // Filters
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<ApplicationStatus | undefined>();
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 350);

  // Modals
  const [viewApp, setViewApp] = useState<Application | null>(null);
  const [deleteApp, setDeleteApp] = useState<Application | null>(null);

  const { data, isLoading, isFetching } = useApplications({
    search: debouncedSearch || undefined,
    status,
    page,
    limit: 10,
  });

  // Stats: fetch all without filters for counts
  const { data: allData } = useApplications({ limit: 1000, page: 1 });

  const deleteMutation = useDeleteApplication();

  const handleSearchChange = useCallback((val: string) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((val: ApplicationStatus | undefined) => {
    setStatus(val);
    setPage(1);
  }, []);

  const handleDelete = useCallback(() => {
    if (!deleteApp) return;
    deleteMutation.mutate(deleteApp.id, {
      onSuccess: () => setDeleteApp(null),
    });
  }, [deleteApp, deleteMutation]);

  const hasFilters = !!debouncedSearch || !!status;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track and manage your job applications</p>
        </div>
        <Button onClick={() => navigate('/add')}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Application
        </Button>
      </div>

      {/* Stats */}
      <StatsCards
        applications={allData?.data ?? []}
        isLoading={isLoading && !allData}
        onFilterStatus={handleStatusChange}
        activeStatus={status}
      />

      {/* Filters */}
      <FilterBar
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        total={allData?.pagination.total}
      />

      {/* Table */}
      <div className={isFetching && !isLoading ? 'opacity-70 transition-opacity' : ''}>
        <ApplicationTable
          applications={data?.data ?? []}
          pagination={data?.pagination}
          isLoading={isLoading}
          onView={setViewApp}
          onEdit={(app) => navigate(`/edit/${app.id}`)}
          onDelete={setDeleteApp}
          onPageChange={setPage}
          onAddNew={() => navigate('/add')}
          hasFilters={hasFilters}
        />
      </div>

      {/* Modals */}
      <ViewApplicationModal
        application={viewApp}
        isOpen={!!viewApp}
        onClose={() => setViewApp(null)}
        onEdit={(app) => navigate(`/edit/${app.id}`)}
      />

      <ConfirmDeleteModal
        isOpen={!!deleteApp}
        onClose={() => setDeleteApp(null)}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
        companyName={deleteApp?.company_name ?? ''}
      />
    </div>
  );
}
