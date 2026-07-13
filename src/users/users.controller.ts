import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserResponseDto } from './dto/user.response.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { ApiOkResponse } from '@nestjs/swagger';

@UseGuards(AuthGuard, RolesGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(UserRole.admin)
@Controller('api/users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post('fast_users')
  makeAccAndWareh() {
    return this.service.makeAccAndWareh();
  }

  @ApiOkResponse({ type: [UserResponseDto] })
  @Get()
  async findAll() {
    const users = await this.service.findAllUsers();
    return users.map((user) => new UserResponseDto(user));
  }

  @ApiOkResponse({ type: UserResponseDto })
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.service.findOneByID(id);
    return new UserResponseDto(user);
  }

  @ApiOkResponse({ type: UserResponseDto })
  @Post()
  async createUser(@Body() dto: CreateUserDto) {
    const newUser = await this.service.createUser(dto);
    return new UserResponseDto(newUser);
  }

  @Patch(':id')
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return await this.service.updateUser(id, dto);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) id: number) {
    return await this.service.deleteUser(id);
  }
}
