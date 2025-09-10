import * as request from 'supertest';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskModule } from '../../src/modules/client/tasks/task.module';
import { TaskEntity } from '../../src/modules/client/tasks/entities/task.entity';
import { DataSource } from 'typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { ApolloDriver } from '@nestjs/apollo';

describe('Tasks E2E', () => {
  let app: INestApplication;
  let server: any;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          dropSchema: true,
          entities: [TaskEntity],
          synchronize: true,
        }),
        GraphQLModule.forRoot({
          driver: ApolloDriver,
          autoSchemaFile: join(process.cwd(), 'test-tasks-schema.gql'),
        }),
        TaskModule,
      ],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );
    await app.init();
    server = app.getHttpServer();
    dataSource = app.get(DataSource);
  });

  afterAll(async () => {
    await dataSource.destroy();
    if (dataSource) {
    }
    if (app) {
      await app.close();
    }
  });

  beforeEach(async () => {
    // Limpa o banco recriando as tabelas
    await dataSource.synchronize(true);
  });

  it('POST /tasks should create a task', async () => {
    const res = await request(server).post('/tasks').send({
      name: 'Task 1',
      description: 'desc',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    expect(res.status).toBe(201);
    expect(res.body.task).toHaveProperty('id');
    expect(res.body.task.name).toBe('Task 1');
  });

  it('PUT /tasks/:id should update a task', async () => {
    const { body } = await request(server).post('/tasks').send({
      name: 'Task 3',
      description: 'desc',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    const res = await request(server).put(`/tasks/${body.task.id}`).send({
      name: 'Task 4',
      description: 'asdass',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    expect(res.status).toBe(200);
    expect(res.body.task.name).toBe('Task 4');
    expect(res.body.task.description).toBe('asdass');
  });

  it('DELETE /tasks/:id should delete a task', async () => {
    const { body } = await request(server).post('/tasks').send({
      name: 'Task 4',
      description: 'asdass',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    const res = await request(server).delete(`/tasks/${body.task.id}`);
    expect(res.status).toBe(200);
  });

  it('should return 404 for non-existent task', async () => {
    const res = await request(server)
      .put('/tasks/invalid-id')
      .send({ name: 'x' });
    expect(res.status).toBe(404);
  });

  it('GraphQL query tasks should return tasks', async () => {
    await request(server).post('/tasks').send({
      name: 'Task 4',
      description: 'asdass',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    const query = `query { tasks { id name } }`;
    const res = await request(server).post('/graphql').send({ query });
    expect(res.body.data.tasks.length).toBeGreaterThanOrEqual(1);
  });

  it('POST /tasks com todos os campos omitidos deve retornar 400', async () => {
    const res = await request(server).post('/tasks').send({});
    expect(res.status).toBe(400);
    expect(res.body.message).toEqual([
      'O nome é obrigatório.',
      'O nome deve ser uma string.',
    ]);
  });

  it('POST /tasks com prioridade inválida deve retornar 400', async () => {
    const res = await request(server).post('/tasks').send({
      name: 'Task Inválida',
      priority: 'INVALID',
    });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain(
      'Prioridade inválida. Valores permitidos: LOW, MEDIUM, HIGH.',
    );
  });

  it('PUT /tasks/:id atualiza apenas um campo (parcial)', async () => {
    const { body } = await request(server).post('/tasks').send({
      name: 'Task Parcial',
      description: 'desc',
      status: 'PENDING',
      priority: 'MEDIUM',
    });
    const res = await request(server).put(`/tasks/${body.task.id}`).send({
      name: 'Task Atualizada',
    });
    expect(res.status).toBe(200);
    expect(res.body.task.name).toBe('Task Atualizada');
    expect(res.body.task.description).toBe('desc');
  });

  it('GraphQL: Query tasks com múltiplos filtros combinados', async () => {
    await request(server).post('/tasks').send({
      name: 'Filtro1',
      status: 'PENDING',
      priority: 'HIGH',
    });
    const query = `query { tasks(filters: { status: PENDING, priority: HIGH }) { id name status priority } }`;
    const res = await request(server).post('/graphql').send({ query });
    expect(
      res.body.data.tasks.some(
        (t: any) => t.status === 'PENDING' && t.priority === 'HIGH',
      ),
    ).toBe(true);
  });

  it('GraphQL: Query tasks após soft delete não retorna removidas', async () => {
    const { body } = await request(server).post('/tasks').send({
      name: 'SoftDeleteGraph',
    });
    await request(server).delete(`/tasks/${body.task.id}`);
    const query = `query { tasks { id name } }`;
    const res = await request(server).post('/graphql').send({ query });
    expect(
      res.body.data.tasks.find((t: any) => t.id === body.task.id),
    ).toBeUndefined();
  });

  it('GraphQL: Query tasks com paginação e ordenação', async () => {
    await request(server).post('/tasks').send({ name: 'Pag1' });
    await request(server).post('/tasks').send({ name: 'Pag2' });
    const query = `query { tasks(page: 1, limit: 1, order: "DESC", orderBy: "createdAt") { id name } }`;
    const res = await request(server).post('/graphql').send({ query });
    expect(res.body.data.tasks.length).toBe(1);
  });
});
