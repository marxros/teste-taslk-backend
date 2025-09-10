import { TaskPriority, TaskStatus } from '../../../interfaces/task.interface';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsString({ message: 'O nome deve ser uma string.' })
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  name: string;

  @IsString({ message: 'A descrição deve ser uma string.' })
  @IsOptional()
  description?: string;






  @IsEnum(TaskStatus, {
    message: 'Status inválido. Valores permitidos: PENDING, IN_PROGRESS, DONE.',
  })
  @IsOptional()
  status?: TaskStatus;

  @IsEnum(TaskPriority, {
    message: 'Prioridade inválida. Valores permitidos: LOW, MEDIUM, HIGH.',
  })
  @IsOptional()
  priority?: TaskPriority;
}
