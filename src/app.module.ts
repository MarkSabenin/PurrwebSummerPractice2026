import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
// import { ConfigService } from '@nestjs/config';
// import { DatabaseModule } from './database/database.module.js';
// import { PostgresDialect, CamelCasePlugin } from 'kysely';
// import { Pool } from 'pg';
// import { KyselyModule } from 'nestjs-kysely';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { ProductsModule } from './products/products.module.js';
import { AuthModule } from './auth/auth.module.js';
// import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // KyselyModule.forRoot({
    //   dialect: new PostgresDialect({
    //     pool: new Pool({
    //       host: process.env.DB_HOST,
    //       port: Number(process.env.DB_PORT),
    //       database: process.env.DB_NAME,
    //       user: process.env.DB_USER,
    //       password: process.env.DB_PASSWORD,
    //     }),
    //   }),
    //   plugins: [new CamelCasePlugin()],
    // }),

    // DatabaseModule,
    UsersModule,
    ProductsModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

// // src/app.module.ts

// import { Module } from '@nestjs/common';
// import { KyselyModule } from 'nestjs-kysely';
// import { PostgresDialect } from 'kysely';
// import { Pool } from 'pg';
// import { UsersModule } from './users/users.module';

// @Module({
//   imports: [

//     UsersModule,
//   ],
// })
// export class AppModule {}
