import { Request, Response, NextFunction } from 'express';
import { applicationService } from '../services/application.service';
import { sendSuccess } from '../utils/response';
import { ApplicationQuery, CreateApplicationInput, UpdateApplicationInput } from '../validators/application.validator';

export class ApplicationController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = req.query as unknown as ApplicationQuery;
      const result = await applicationService.getAll(query);
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const application = await applicationService.getById(req.params.id);
      sendSuccess(res, application);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const application = await applicationService.create(req.body as CreateApplicationInput);
      sendSuccess(res, application, 'Application created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const application = await applicationService.update(
        req.params.id,
        req.body as UpdateApplicationInput
      );
      sendSuccess(res, application, 'Application updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await applicationService.delete(req.params.id);
      sendSuccess(res, null, 'Application deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const applicationController = new ApplicationController();
