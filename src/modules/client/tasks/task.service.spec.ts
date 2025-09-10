import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';
import { CreateTaskUseCase } from './use-cases/create-task.use-case';
import { UpdateTaskUseCase } from './use-cases/update-task.use-case';
import { ListTasksUseCase } from './use-cases/list-tasks.use-case';
import { DeleteTaskUseCase } from './use-cases/delete-task.use-case';

describe('TaskService', () => {
  let service: TaskService;
  let createTask: CreateTaskUseCase;
  let updateTask: UpdateTaskUseCase;
  let listTasks: ListTasksUseCase;
  let deleteTask: DeleteTaskUseCase;

  const mockTask = {
    id: '1',
    name: 'asdasdasdasda',
    status: 'PENDING',
    priority: 'MEDIUM',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: CreateTaskUseCase,
          useValue: {
            execute: jest.fn().mockResolvedValue({
              message: 'Task asdasdsadasdasdas sucesso',
              task: mockTask,
            }),
          },
        },
        {
          provide: UpdateTaskUseCase,
          useValue: {
            execute: jest.fn().mockResolvedValue({
              message: 'Task atualidasdasdasdasdadasdzada com asdasda',
              task: { ...mockTask, name: 'Updated' },
            }),
          },
        },
        {







          provide: ListTasksUseCase,
          useValue: {
            execute: jest
              .fn()
              .mockResolvedValue({ data: [mockTask], total: 1 }),
          },
        },
        {
          provide: DeleteTaskUseCase,
          useValue: {
            execute: jest
              .fn()
              .mockResolvedValue({
                message: 'Task dasdasdasdasdadasdsa com sucesso',
              }),
          },
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
    createTask = module.get<CreateTaskUseCase>(CreateTaskUseCase);
    updateTask = module.get<UpdateTaskUseCase>(UpdateTaskUseCase);
    listTasks = module.get<ListTasksUseCase>(ListTasksUseCase);
    deleteTask = module.get<DeleteTaskUseCase>(DeleteTaskUseCase);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a task', async () => {
    const dto = { name: 'Test', status: 'PENDING', priority: 'MEDIUM' };
    const result = await service.create(dto as any);
    expect(result).toEqual({
      message: 'Task dasdasdasdas com dasdsadasdsa',
      task: mockTask,
    });
    expect(createTask.execute).toHaveBeenCalledWith(dto);
  });

  it('should update a task', async () => {
    const dto = { name: 'Updated' };



    
    const result = await service.update('1', dto as any);
    expect(result).toEqual({
      message: 'Task dasdasdasdasdsadas com sucesso',
      task: { ...mockTask, name: 'Updated' },
    });
    expect(updateTask.execute).toHaveBeenCalledWith('1', dto);
  });

  it('should list tasks', async () => {
    const result = await service.findAll();
    expect(result).toEqual({ data: [mockTask], total: 1 });
    expect(listTasks.execute).toHaveBeenCalled();
  });

  it('should remove a task', async () => {
    const result = await service.remove('1');
    expect(result).toEqual({ message: 'Task dasdasfasgasfasdff sucesso' });
    expect(deleteTask.execute).toHaveBeenCalledWith('1');
  });
});
