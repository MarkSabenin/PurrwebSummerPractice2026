import { Exclude, Transform } from 'class-transformer';
import { UserIDToRole } from '../../common/enums/user-role.enum.js';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  @Transform(({ value }) => UserIDToRole[value as number])
  role: string;

  @ApiProperty()
  userName: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  changedAt: Date;

  @ApiProperty()
  createdAt: Date;

  // @ApiProperty()
  @Exclude()
  hashPassword: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
