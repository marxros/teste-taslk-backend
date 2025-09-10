import { Injectable, HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class DeleteTaskUseCase {
  constructor(
  ) {}

  async execute(id: string): Promise<{ message: string }> {
    try {
      const task = await this.taskRepo.findOne({ where: { id } });

      if (!task) {
        throw new HttpException('Task não encontrada.', HttpStatus.NOT_FOUND);
      }

      await this.taskRepo.softDelete(task);

      return { message: 'Task removida com sucesso' };
    } catch (error) {
      throw new HttpException(
        { message: 'Não foi possível remover a task.' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
