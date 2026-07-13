import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
// import { jwtConstants } from './constants.js';
// import { APP_GUARD } from '@nestjs/core';
// import { AuthGuard } from '../common/guards/auth.guard.js';
// import { RolesGuard } from '../common/guards/roles.guard.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CommonModule } from '../common/common.module.js';

@Module({
  imports: [
    UsersModule,
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: '1200s',
        },
      }),
    }),
    CommonModule,
    // JwtModule
  ],
  providers: [
    AuthService,
    // AuthGuard,
    // RolesGuard,
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard,
    // },
    // {
    //   provide: APP_GUARD,
    //   useClass: RolesGuard,
    // },
  ],
  controllers: [AuthController],
  exports: [
    JwtModule,
    // AuthGuard,
    // RolesGuard,
  ],
})
export class AuthModule {}
