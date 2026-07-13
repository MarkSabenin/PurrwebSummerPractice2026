import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
// import { AuthModule } from '../auth/auth.module.js';
import { CommonModule } from '../common/common.module.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  // imports: [AuthModule]
  imports: [CommonModule, DatabaseModule],
})
export class ProductsModule {}
