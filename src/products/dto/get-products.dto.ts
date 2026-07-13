import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class GetProductsDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  nextCursor?: string; // Тот самый курсор. Строка, которую пришлет фронтенд

  @ApiProperty()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10; // Сколько элементов взять за раз
}
