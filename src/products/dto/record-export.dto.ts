import { IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RecordExportDto {
  @ApiProperty()
  @IsInt({ message: 'Изменение должно быть числом' })
  @IsNotEmpty({ message: 'Изменение не должно быть пустым' })
  @Min(1)
  change: number;
}
