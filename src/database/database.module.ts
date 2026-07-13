import { Global, Module, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import pg from 'pg';
import { CamelCasePlugin, Kysely, PostgresDialect } from 'kysely';
// import { Database } from './types.js';
import { DB } from './db.js';

export const databaseConnection = 'DATABASE_CONNECTION';

const databaseProvider: Provider = {
  provide: databaseConnection,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const pool = new pg.Pool({
      host: configService.get<string>('DB_HOST'),
      port: configService.get<number>('DB_PORT'),
      user: configService.get<string>('DB_USER'),
      password: configService.get<string>('DB_PASSWORD'),
      database: configService.get<string>('DB_NAME'),
      max: 10,
    });

    return new Kysely<DB>({
      dialect: new PostgresDialect({ pool }),
      plugins: [new CamelCasePlugin()],
    });
  },
};

@Global()
@Module({
  providers: [databaseProvider],
  exports: [databaseConnection],
})
export class DatabaseModule {}
