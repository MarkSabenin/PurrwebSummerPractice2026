import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// TODO APIproperty, serealisation
export class SignInDto {
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty({ message: 'Почта обязательна для заполнения' })
  @IsString({ message: 'Почта должна быть строкой' })
  email: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'Пароль обязателен для заполнения' })
  @IsString({ message: 'Пароль должен быть строкой' })
  password: string;
}
