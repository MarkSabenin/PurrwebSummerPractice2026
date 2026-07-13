import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
// import { GetProductsCursorDto } from './dto/get-products.dto.js';
// import { ProductsResponseDto } from './dto/products-response.dto.js'
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Kysely, sql } from 'kysely';
import { DB } from '../database/db.js';
import { databaseConnection } from '../database/database.module.js';
// import { InjectKysely } from 'nestjs-kysely';
import { RecordImportDto } from './dto/record-import.dto.js';
import { RecordExportDto } from './dto/record-export.dto.js';

@Injectable()
export class ProductsService {
  constructor(@Inject(databaseConnection) private readonly db: Kysely<DB>) {}
  // constructor(@InjectKysely() private readonly db: Kysely<DB>) {}

  async findProducts() {
    const products = await this.db.selectFrom('products').selectAll().execute();
    // if (!products) {
    //   throw new NotFoundException();
    // }
    return products;
  }

  async findOneProduct(id: number) {
    const oneProduct = await this.db
      .selectFrom('products')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();
    if (!oneProduct) {
      throw new NotFoundException();
    }

    return oneProduct;
  }
  async createProduct(dto: CreateProductDto) {
    const newProduct = await this.db
      .insertInto('products')
      .values({
        title: dto.title,
        amount: dto.amount,
        maxLimit: dto.maxLimit,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return newProduct;
  }

  async updateProduct(id: number, dto: UpdateProductDto) {
    await this.db
      .updateTable('products')
      .set(dto)
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirst();
  }

  async deleteProduct(id: number) {
    await this.db
      .deleteFrom('products')
      .where('id', '=', id)
      .returningAll()
      .execute();
  }

  async recordImport(id: number, dto: RecordImportDto) {
    const { change } = dto;
    const product = await this.findOneProduct(id);
    if (!product) {
      throw new NotFoundException();
    }
    // const newAmount = Math.min(change + product.amount, product.maxLimit);
    if (product.amount + change > product.maxLimit) {
      return new BadRequestException(
        `Количество товаров превышает вместимость ${product.amount}`,
      );
    }
    const newAmount = product.amount + change;
    return await this.db
      .updateTable('products')
      .set({
        amount: newAmount,
        changedAt: sql`NOW()`,
      })
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirst();
  }

  async recordExport(id: number, dto: RecordExportDto) {
    const { change } = dto;
    const product = await this.findOneProduct(id);
    if (!product) {
      throw new NotFoundException();
    }
    // const newAmount = Math.min(change + product.amount, product.maxLimit);
    if (product.amount - change < 0) {
      return new BadRequestException(
        `Нельзя вывести столько товаров со склада, сейчас на складе ${product.amount}`,
      );
    }
    const newAmount = product.amount - change;
    return await this.db
      .updateTable('products')
      .set({
        amount: newAmount,
        changedAt: sql`NOW()`,
      })
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirst();
  }
}
