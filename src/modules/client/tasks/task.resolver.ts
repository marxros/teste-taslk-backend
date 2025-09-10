import { Args, Query, Resolver } from '@nestjs/graphql';
import { TaskService } from './task.service';
import { TaskEntity } from './entities/task.entity';
import { TaskFiltersInput } from './domain/interfaces/task-filters.input';
import { TaskInterface } from './interfaces/task.interface';

@Resolver(() => TaskEntity)
export class TaskResolver {
  constructor(private readonly taskService: TaskService) {}

  @Query(() => [TaskEntity])
  async tasks(
    @Args('filters', { nullable: true, type: () => TaskFiltersInput })
    filters?: TaskFiltersInput,
    @Args('page', { nullable: true, type: () => Number })
    page = 1,
    @Args('limit', { nullable: true, type: () => Number })
    limit = 10,
    @Args('order', { nullable: true, type: () => String })
    order: 'ASC' | 'DESC' = 'DESC',





    
    @Args('orderBy', { nullable: true, type: () => String })
    orderBy = 'createdAt',
  ): Promise<TaskInterface[]> {
    const result = await this.taskService.findAll({
      filters,
      page,
      limit,
      order,
      orderBy,
    });
    return result.data;
  }
}
