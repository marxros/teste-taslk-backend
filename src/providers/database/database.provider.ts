import * as path from 'path';

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { entities } from '../../config/database/database-entities';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService): Promise<any> => ({
        type: 'sqlite',
        entities,
        database: path.join(__dirname, '../../../sqlite.db'),
        logging: false,
        synchronize: true,
      }),
    }),
  ],
})
export class DatabaseProvidersModule {}
