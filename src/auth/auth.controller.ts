import {
  Body,
  Controller,
  Get,
  // HttpCode,
  // HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { AuthService } from './auth.service.js';
import { SignInDto } from './dto/signin.dto.js';
import { FastifyRequest } from 'fastify';
// import { Public } from '../common/decorators/public.decorator.js';
// import { Roles } from '../common/decorators/roles.decorator.js';
// import { UserRole } from '../common/enums/user-role.enum.js';
// import { RolesGuard } from '../common/guards/roles.guard.js';

interface AuthenticatedRequest extends FastifyRequest {
  user: SignInDto;
}

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // @Public()
  // @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto.email, signInDto.password);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  // @Roles(UserRole.admin)
  getProfile(@Request() req: AuthenticatedRequest) {
    return req.user;
  }
}
