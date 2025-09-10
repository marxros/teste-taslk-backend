import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity } from '../entities/task.entity';
import { CreateTaskDto } from '../dto/create-task.dto';
import { TaskInterface } from '../interfaces/task.interface';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepo: Repository<TaskEntity>,
  ) {}

  async execute(
    dto: CreateTaskDto,
  ): Promise<{ message: string; task: TaskInterface }> {
    try {
      const entity = Object.assign(new TaskEntity(), dto);
      const task = await this.taskRepo.save(entity);

      return { message: 'Task criada com sucesso', task };
    } catch (error) {
      throw new HttpException(
        { message: 'Não foi possível criar a task.' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
