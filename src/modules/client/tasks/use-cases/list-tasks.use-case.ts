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

const ORDERABLE_FIELDS = new Set<keyof TaskEntity>([
  'createdAt',
  'updatedAt',
  'name',
  'status',
  'priority',
]);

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
      const safePage = Number.isFinite(page) ? Math.max(1, page) : 1;
      const safeLimit = Number.isFinite(limit)
        ? Math.min(100, Math.max(1, limit))
        : 10;
      const safeOrder: 'ASC' | 'DESC' = order === 'ASC' ? 'ASC' : 'DESC';
      const safeOrderBy = ORDERABLE_FIELDS.has(orderBy as keyof TaskEntity)
        ? (orderBy as keyof TaskEntity)
        : 'createdAt';

      const qb = this.taskRepo
        .createQueryBuilder('task')
        .where('task.deletedAt IS NULL');

      if (filters?.status)
        qb.andWhere('task.status = :status', { status: filters.status });
      if (filters?.priority)
        qb.andWhere('task.priority = :priority', {
          priority: filters.priority,
        });

      // SQLite não suporta ILIKE. Aqui fazemos busca case-insensitive via LOWER().
      if (filters?.search) {
        qb.andWhere('LOWER(task.name) LIKE LOWER(:search)', {
          search: `%${filters.search}%`,
        });
      }

      qb.orderBy(`task.${String(safeOrderBy)}`, safeOrder)
        .skip((safePage - 1) * safeLimit)
        .take(safeLimit);

      const [data, total] = await qb.getManyAndCount();
      return { data, total };
    } catch (error) {
      throw new HttpException(
        { message: 'Não foi possível listar as tasks.' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
