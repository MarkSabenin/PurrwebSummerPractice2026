// import { Generated } from 'kysely';
import { ApiProperty } from '@nestjs/swagger';

export class ProductsResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  max_limit: number;

  @ApiProperty()
  changedAt: Date;

  @ApiProperty()
  createdAt: Date;

  //   @Exclude()
  //   password_hash: string;

  constructor(partial: Partial<ProductsResponseDto>) {
    Object.assign(this, partial);
  }
}
