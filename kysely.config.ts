import { defineConfig } from 'kysely-ctl';
import { PostgresDialect, CamelCasePlugin } from 'kysely';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  dialect: new PostgresDialect({
    pool: new Pool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    }),
  }),
  migrations: {
    migrationFolder: 'src/database/migrations',
  },
  plugins: [new CamelCasePlugin()],
});
