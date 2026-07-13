import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty()
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Название не должно быть пустым' })
  title: string;

  @ApiProperty()
  @IsInt({ message: 'Количество должно быть целым числом' })
  @IsNotEmpty({ message: 'amount обязателен для заполнения' })
  @Min(0)
  amount: number;

  @ApiProperty()
  @IsInt({ message: 'Вместимость должна быть целым числом' })
  @IsNotEmpty({ message: 'max_limit обязателен для заполнения' })
  @Min(1)
  maxLimit: number;
}
