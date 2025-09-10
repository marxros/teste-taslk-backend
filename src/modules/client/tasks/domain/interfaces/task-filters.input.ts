import { InputType, Field } from '@nestjs/graphql';
import { TaskPriority, TaskStatus } from '../../interfaces/task.interface';
import { IsOptional } from 'class-validator';

@InputType()
export class TaskFiltersInput {
  @Field(() => TaskStatus, { nullable: true })
  @IsOptional()
  status?: TaskStatus;

  @Field(() => TaskPriority, { nullable: true })
  @IsOptional()
  priority?: TaskPriority;






  
  @Field({ nullable: true })
  @IsOptional()
  search?: string;
}
