import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from '../entities/task.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DeleteTaskUseCase {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepo: Repository<TaskEntity>,
  ) {}

  async execute(id: string): Promise<{ message: string }> {
    const task = await this.taskRepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException({
        message: 'Task não encontrada.',
        statusCode: HttpStatus.NOT_FOUND,
      });
    }

    await this.taskRepo.softRemove(task);

    return { message: 'Task removida com sucesso' };
  }
}
