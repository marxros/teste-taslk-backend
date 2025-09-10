import {
  Injectable,
  NotFoundException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity } from '../entities/task.entity';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TaskInterface } from '../interfaces/task.interface';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepo: Repository<TaskEntity>,
  ) {}

  async execute(
    id: string,
    dto: UpdateTaskDto,
  ): Promise<{ message: string; task: TaskInterface }> {
    try {
      const task = await this.taskRepo.findOne({ where: { id } });

      if (!task) {
        throw new NotFoundException('Task não encontrada.');
      }

      Object.assign(task, dto);
      const updatedTask = await this.taskRepo.save(task);

      return { message: 'Task atualizada com sucesso', task: updatedTask };
    } catch (error) {
      throw new HttpException(
        { message: 'Não foi possível atualizar a task.' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
