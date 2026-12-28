import { join } from 'node:path';
import type { PostgresDataSourceOptions } from 'typeorm/driver/postgres/PostgresDataSourceOptions.js';
import { env } from '../env';

export const databaseOptions = {
  type: 'postgres',
  url: env.DB_URL,
  synchronize: false,
  migrations: [join(process.cwd(), 'migrations', '*{.ts,.js}')],
  migrationsRun: false,
  extra: {
    max: env.DB_MAX_CONN,
    idleTimeoutMillis: env.DB_IDLE_TIMEOUT,
    connectionTimeoutMillis: env.DB_CONN_TIMEOUT,
  },
} satisfies PostgresDataSourceOptions;
