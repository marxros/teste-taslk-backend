import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

// Providers
import { ConfigProvidersModule } from '../providers/config/config.providers';
import { DatabaseProvidersModule } from '../providers/database/database.provider';
import { GraphQLProvidersModule } from '../providers/graphql/graphql.provider';

// Modules
import { TaskModule } from '../modules/client/tasks/task.module';

@Module({
  imports: [
    ConfigProvidersModule,
    DatabaseProvidersModule,
    GraphQLProvidersModule,
    ScheduleModule.forRoot(),
    TaskModule,
  ],
})
export class AppModule {}
