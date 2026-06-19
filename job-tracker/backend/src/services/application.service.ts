import { Application, PaginatedResult } from '../types';
import { applicationRepository } from '../repositories/application.repository';
import { CreateApplicationInput, UpdateApplicationInput, ApplicationQuery } from '../validators/application.validator';
import { NotFoundError } from '../utils/errors';

export class ApplicationService {
  async getAll(query: ApplicationQuery): Promise<PaginatedResult<Application>> {
    return applicationRepository.findAll(query);
  }

  async getById(id: string): Promise<Application> {
    const application = await applicationRepository.findById(id);
    if (!application) {
      throw new NotFoundError('Application');
    }
    return application;
  }

  async create(data: CreateApplicationInput): Promise<Application> {
    return applicationRepository.create(data);
  }

  async update(id: string, data: UpdateApplicationInput): Promise<Application> {
    const application = await applicationRepository.update(id, data);
    if (!application) {
      throw new NotFoundError('Application');
    }
    return application;
  }

  async delete(id: string): Promise<void> {
    const deleted = await applicationRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError('Application');
    }
  }
}

export const applicationService = new ApplicationService();
