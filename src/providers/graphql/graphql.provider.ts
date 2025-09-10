import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

// Modules
import { TaskModule } from '../../modules/client/tasks/task.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      include: [TaskModule],
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
      playground: false,
      buildSchemaOptions: {
        dateScalarMode: 'isoDate',
      },
    }),
  ],
})
export class GraphQLProvidersModule {}
