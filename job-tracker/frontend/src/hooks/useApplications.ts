import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query';
import { applicationsApi } from '../api/applications';
import {
  ApplicationFilters,
  CreateApplicationPayload,
  UpdateApplicationPayload,
} from '../types';
import toast from 'react-hot-toast';

export const APPLICATION_KEYS = {
  all: ['applications'] as const,
  lists: () => [...APPLICATION_KEYS.all, 'list'] as const,
  list: (filters: ApplicationFilters) => [...APPLICATION_KEYS.lists(), filters] as const,
  detail: (id: string) => [...APPLICATION_KEYS.all, 'detail', id] as const,
};

export function useApplications(filters: ApplicationFilters) {
  return useQuery({
    queryKey: APPLICATION_KEYS.list(filters),
    queryFn: () => applicationsApi.getAll(filters),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });
}

export function useApplication(id: string) {
  return useQuery({
    queryKey: APPLICATION_KEYS.detail(id),
    queryFn: () => applicationsApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateApplicationPayload) => applicationsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPLICATION_KEYS.lists() });
      toast.success('Application added successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message ?? 'Failed to create application');
    },
  });
}

export function useUpdateApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateApplicationPayload }) =>
      applicationsApi.update(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: APPLICATION_KEYS.detail(id) });
      const previous = queryClient.getQueryData(APPLICATION_KEYS.detail(id));
      queryClient.setQueryData(APPLICATION_KEYS.detail(id), (old: unknown) => ({
        ...(old as object),
        ...payload,
      }));
      return { previous, id };
    },
    onError: (error: Error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(APPLICATION_KEYS.detail(context.id), context.previous);
      }
      toast.error(error.message ?? 'Failed to update application');
    },
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: APPLICATION_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: APPLICATION_KEYS.detail(id) });
      toast.success('Application updated successfully!');
    },
  });
}

export function useDeleteApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => applicationsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: APPLICATION_KEYS.lists() });
      toast.success('Application deleted');
    },
    onError: (error: Error) => {
      toast.error(error.message ?? 'Failed to delete application');
    },
  });
}
