import {
  Injectable,
  Inject,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
// import { GetProductsCursorDto } from './dto/get-products.dto.js';
// import { ProductsResponseDto } from './dto/products-response.dto.js'
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserRole, UserRoleToID } from '../common/enums/user-role.enum.js';
// import { UpdateProductDto } from './dto/update-product.dto.js'
import { Kysely } from 'kysely';
// import { Database } from '../database/types.js';
import { DB } from '../database/db.js';
import { databaseConnection } from '../database/database.module.js';
// import { InjectKysely } from 'nestjs-kysely';
import { UpdateUserDto } from './dto/update-user.dto.js';
@Injectable()
export class UsersService {
  constructor(@Inject(databaseConnection) private readonly db: Kysely<DB>) {}
  // constructor(@InjectKysely() private readonly db: Kysely<DB>) {}

  async findAllUsers() {
    return await this.db
      .selectFrom('users')
      .select(['id', 'roleId', 'email', 'userName', 'changedAt', 'createdAt'])
      .execute();
  }

  async findOneByID(id: number) {
    const user = await this.db
      .selectFrom('users')
      .select(['id', 'roleId', 'email', 'userName', 'changedAt', 'createdAt'])
      // .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }
  async findOneByEmail(email: string) {
    const user = await this.db
      .selectFrom('users')
      .select(['id', 'roleId', 'email', 'userName', 'changedAt', 'createdAt'])
      .where('email', '=', email)
      .executeTakeFirst();

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }
  async findOneByEmailWithPass(email: string) {
    const user = await this.db
      .selectFrom('users')
      .select([
        'id',
        'roleId',
        'email',
        'userName',
        'changedAt',
        'createdAt',
        'hashPassword',
      ])
      .where('email', '=', email)
      .executeTakeFirst();

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }

  async createUser(dto: CreateUserDto) {
    const { role, userName, email, password } = dto;
    const existingUser = await this.findOneByEmail(email);
    if (existingUser) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await this.db
      .insertInto('users')
      .values({
        roleId: UserRoleToID[role],
        userName: userName,
        email: email,
        hashPassword: hashPassword,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return newUser;
  }

  async updateUser(id: number, dto: UpdateUserDto) {
    await this.db
      .updateTable('users')
      .set(dto)
      .where('id', '=', id)
      .returning(['id', 'userName', 'email'])
      .executeTakeFirst();
  }

  async deleteUser(id: number) {
    await this.db
      .deleteFrom('users')
      .where('id', '=', id)
      .returning(['id', 'userName', 'email'])
      .execute();
  }

  async makeAccAndWareh() {
    const hashPassword = await bcrypt.hash('7777', 10);
    const newAcc = await this.db
      .insertInto('users')
      .values({
        roleId: UserRoleToID[UserRole.accountant],
        userName: 'new accountant',
        email: 'accountant@gmail.com',
        hashPassword: hashPassword,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    const newWareh = await this.db
      .insertInto('users')
      .values({
        roleId: UserRoleToID[UserRole.warehouse],
        userName: 'new warehouse',
        email: 'warehouse@gmail.com',
        hashPassword: hashPassword,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return [newAcc, newWareh];
  }
}
