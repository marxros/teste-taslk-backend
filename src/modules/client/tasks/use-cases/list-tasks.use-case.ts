import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TaskEntity } from '../entities/task.entity';
import { TaskInterface } from '../interfaces/task.interface';

export interface ListTasksFilters {
  status?: string;
  priority?: string;
  search?: string;
}

@Injectable()
export class ListTasksUseCase {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepo: Repository<TaskEntity>,
  ) {}

  async execute({
    filters = {},
    page = 1,
    limit = 10,
    order = 'DESC',
    orderBy = 'createdAt',
  }: {
    filters?: ListTasksFilters;
    page?: number;
    limit?: number;
    order?: 'ASC' | 'DESC';
    orderBy?: string;
  } = {}): Promise<{ data: TaskInterface[]; total: number }> {
    try {
      const where: any = { deletedAt: null };
      if (filters?.status) where.status = filters.status;
      if (filters?.priority) where.priority = filters.priority;
      if (filters?.search) {
        where.name = () => `name ILIKE '%${filters.search}%'`;
      }
      const [data, total] = await this.taskRepo.findAndCount({
        where,
        order: { [orderBy]: order },
        skip: (page - 1) * limit,
        take: limit,
      });
      return { data, total };
    } catch (error) {
      throw new HttpException(
        { message: 'Não foi possível listar as tasks.' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
