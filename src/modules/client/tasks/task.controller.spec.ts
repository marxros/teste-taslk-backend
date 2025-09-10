import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

describe('TaskController', () => {
  let controller: TaskController;
  let service: TaskService;

  const mockTask = {
    id: '1',
    name: 'Test',
    status: 'PENDING',
    priority: 'MEDIUM',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        {
          provide: TaskService,
          useValue: {
            create: jest.fn().mockResolvedValue(mockTask),
            update: jest
              .fn()
              .mockResolvedValue({ ...mockTask, name: 'Updated' }),
            remove: jest
              .fn()
              .mockResolvedValue({ ...mockTask, deletedAt: new Date() }),
          },
        },
      ],
    }).compile();

    controller = module.get<TaskController>(TaskController);
    service = module.get<TaskService>(TaskService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a task', async () => {
    const dto: CreateTaskDto = {
      name: 'Test',
      status: 'PENDING',
      priority: 'MEDIUM',
    } as any;
    await expect(controller.create(dto)).resolves.toEqual(mockTask);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should update a task', async () => {
    const dto: UpdateTaskDto = { name: 'Updated' } as any;
    await expect(controller.update('1', dto)).resolves.toEqual({
      ...mockTask,
      name: 'Updated',
    });
    expect(service.update).toHaveBeenCalledWith('1', dto);
  });

  it('should remove a task', async () => {
    await expect(controller.remove('1')).resolves.toHaveProperty('deletedAt');
    expect(service.remove).toHaveBeenCalledWith('1');
  });
});
