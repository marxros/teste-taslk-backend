// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();

import * as path from 'path';

import { DataSource, DataSourceOptions } from 'typeorm';
import { entities } from './database-entities';

export const ormOptions: DataSourceOptions = {
  type: 'sqlite',
  database: path.join(__dirname, '../../../../tmp/sqlite.db'),
  entities,
  migrations: [path.join(__dirname, '../../database/migrations/*{.ts,.js}')],
  synchronize: true,
  logging: false,
};

export const AppDataSource = new DataSource(ormOptions);
