import { UserRole } from '../../common/enums/user-role.enum.js';
import { IsEnum, IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty()
  @IsString({ message: 'Роль должна быть строкой!' })
  @IsEnum(UserRole, {
    message: `Роль должна быть одной из: ${Object.values(UserRole).join(', ')}`,
  })
  role: string;

  @ApiProperty()
  @IsString({ message: 'Имя должно быть строкой!' })
  userName: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(4, { message: 'Пароль должен быть не менее 6 символов' })
  password: string;
}
