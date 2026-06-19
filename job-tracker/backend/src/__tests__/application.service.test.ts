import { ApplicationService } from '../services/application.service';
import { applicationRepository } from '../repositories/application.repository';
import { NotFoundError } from '../utils/errors';
import { JobType, ApplicationStatus } from '@prisma/client';
import { Application } from '../types';

// Mock the repository
jest.mock('../repositories/application.repository');

const mockRepository = applicationRepository as jest.Mocked<typeof applicationRepository>;

const mockApplication: Application = {
  id: 'test-uuid-1',
  company_name: 'Test Corp',
  job_title: 'Software Engineer',
  job_type: JobType.FullTime,
  status: ApplicationStatus.Applied,
  applied_date: new Date('2024-01-15'),
  notes: 'Test notes',
  created_at: new Date(),
  updated_at: new Date(),
};

describe('ApplicationService', () => {
  let service: ApplicationService;

  beforeEach(() => {
    service = new ApplicationService();
    jest.clearAllMocks();
  });

  describe('getById', () => {
    it('should return an application when found', async () => {
      mockRepository.findById = jest.fn().mockResolvedValue(mockApplication);

      const result = await service.getById('test-uuid-1');

      expect(mockRepository.findById).toHaveBeenCalledWith('test-uuid-1');
      expect(result).toEqual(mockApplication);
    });

    it('should throw NotFoundError when application does not exist', async () => {
      mockRepository.findById = jest.fn().mockResolvedValue(null);

      await expect(service.getById('nonexistent-id')).rejects.toThrow(NotFoundError);
      await expect(service.getById('nonexistent-id')).rejects.toThrow('Application not found');
    });
  });

  describe('create', () => {
    it('should create and return a new application', async () => {
      mockRepository.create = jest.fn().mockResolvedValue(mockApplication);

      const input = {
        company_name: 'Test Corp',
        job_title: 'Software Engineer',
        job_type: JobType.FullTime,
        status: ApplicationStatus.Applied,
        applied_date: '2024-01-15',
      };

      const result = await service.create(input);

      expect(mockRepository.create).toHaveBeenCalledWith(input);
      expect(result).toEqual(mockApplication);
    });
  });

  describe('update', () => {
    it('should update and return the application', async () => {
      const updated = { ...mockApplication, status: ApplicationStatus.Interviewing };
      mockRepository.update = jest.fn().mockResolvedValue(updated);

      const result = await service.update('test-uuid-1', { status: ApplicationStatus.Interviewing });

      expect(result.status).toBe(ApplicationStatus.Interviewing);
    });

    it('should throw NotFoundError when application to update does not exist', async () => {
      mockRepository.update = jest.fn().mockResolvedValue(null);

      await expect(
        service.update('nonexistent-id', { status: ApplicationStatus.Offer })
      ).rejects.toThrow(NotFoundError);
    });
  });

  describe('delete', () => {
    it('should delete an application successfully', async () => {
      mockRepository.delete = jest.fn().mockResolvedValue(true);

      await expect(service.delete('test-uuid-1')).resolves.toBeUndefined();
      expect(mockRepository.delete).toHaveBeenCalledWith('test-uuid-1');
    });

    it('should throw NotFoundError when application to delete does not exist', async () => {
      mockRepository.delete = jest.fn().mockResolvedValue(false);

      await expect(service.delete('nonexistent-id')).rejects.toThrow(NotFoundError);
    });
  });

  describe('getAll', () => {
    it('should return paginated results', async () => {
      const paginatedResult = {
        data: [mockApplication],
        pagination: {
          total: 1,
          page: 1,
          limit: 10,
          totalPages: 1,
          hasNext: false,
          hasPrev: false,
        },
      };
      mockRepository.findAll = jest.fn().mockResolvedValue(paginatedResult);

      const result = await service.getAll({ page: 1, limit: 10 });

      expect(result.data).toHaveLength(1);
      expect(result.pagination.total).toBe(1);
    });
  });
});
