import { ApplicationStatus, Prisma } from '@prisma/client';
import prisma from '../config/database';
import { Application, PaginatedResult } from '../types';
import { CreateApplicationInput, UpdateApplicationInput, ApplicationQuery } from '../validators/application.validator';

export class ApplicationRepository {
  async findAll(query: ApplicationQuery): Promise<PaginatedResult<Application>> {
    const { status, search, page, limit } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ApplicationWhereInput = {};

    if (status) {
      where.status = status as ApplicationStatus;
    }

    if (search) {
      where.OR = [
        { company_name: { contains: search, mode: 'insensitive' } },
        { job_title: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, applications] = await prisma.$transaction([
      prisma.application.count({ where }),
      prisma.application.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: applications as Application[],
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async findById(id: string): Promise<Application | null> {
    const application = await prisma.application.findUnique({ where: { id } });
    return application as Application | null;
  }

  async create(data: CreateApplicationInput): Promise<Application> {
    const application = await prisma.application.create({
      data: {
        ...data,
        applied_date: new Date(data.applied_date),
      },
    });
    return application as Application;
  }

  async update(id: string, data: UpdateApplicationInput): Promise<Application | null> {
    try {
      const updateData: Prisma.ApplicationUpdateInput = { ...data };
      if (data.applied_date) {
        updateData.applied_date = new Date(data.applied_date);
      }

      const application = await prisma.application.update({
        where: { id },
        data: updateData,
      });
      return application as Application;
    } catch (error) {
      const prismaError = error as Error & { code?: string };
      if (prismaError.code === 'P2025') return null;
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.application.delete({ where: { id } });
      return true;
    } catch (error) {
      const prismaError = error as Error & { code?: string };
      if (prismaError.code === 'P2025') return false;
      throw error;
    }
  }
}

export const applicationRepository = new ApplicationRepository();
