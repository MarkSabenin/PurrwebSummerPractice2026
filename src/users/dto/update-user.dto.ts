import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../common/enums/user-role.enum.js';
import { IsEnum, IsString, IsOptional, IsEmail } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty()
  @IsString({ message: 'Роль должна быть строкой' })
  @IsEnum(UserRole, {
    message: `Роль должна быть одной из: ${Object.values(UserRole).join(', ')}`,
  })
  @ApiProperty()
  @IsOptional()
  role: string;

  @ApiProperty()
  @IsString({ message: 'Имя должно быть строкой' })
  @IsOptional()
  userName: string;

  @ApiProperty()
  @IsEmail()
  @IsOptional()
  email: string;
}
