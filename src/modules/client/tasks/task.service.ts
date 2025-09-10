import { Injectable } from '@nestjs/common';
import { CreateTaskUseCase } from './use-cases/create-task.use-case';
import { UpdateTaskUseCase } from './use-cases/update-task.use-case';
import {
  ListTasksUseCase,
  ListTasksFilters,
} from './use-cases/list-tasks.use-case';
import { DeleteTaskUseCase } from './use-cases/delete-task.use-case';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskInterface } from './interfaces/task.interface';

@Injectable()
export class TaskService {
  constructor(
    private readonly listTasks: ListTasksUseCase,
    private readonly createTask: CreateTaskUseCase,
    private readonly updateTask: UpdateTaskUseCase,





    private readonly deleteTask: DeleteTaskUseCase,
  ) {}

  async findAll(
    params: {
      filters?: ListTasksFilters;
      page?: number;
      limit?: number;
      order?: 'ASC' | 'DESC';
      orderBy?: string;
    } = {},
  ) {
    return await this.listTasks.execute(params);
  }

  async create(
    data: CreateTaskDto,
  ): Promise<{ message: string; task: any }> {
    return await this.createTask.execute(data);
  }

  async update(
    id: string,
    data: UpdateTaskDto,
  ): Promise<{ message: string; task: TaskInterface }> {
    return await this.updateTask.execute(id, data);
  }

  async remove(id: string): Promise<{ message: string }> {
    return await this.deleteTask.execute(id);
  }
}
