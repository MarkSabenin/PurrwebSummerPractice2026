import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, Min, IsOptional } from 'class-validator';

export class UpdateProductDto {
  @ApiProperty()
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Название не должно быть пустым' })
  @IsOptional()
  title: string;

  @ApiProperty()
  @IsInt({ message: 'Количество должно быть целым числом' })
  @IsNotEmpty({ message: 'amount обязателен для заполнения' })
  @Min(0)
  @IsOptional()
  amount: number;

  @ApiProperty()
  @IsInt({ message: 'Вместимость должна быть целым числом' })
  @IsNotEmpty({ message: 'max_limit обязателен для заполнения' })
  @Min(1)
  @IsOptional()
  max_limit: number;
}
