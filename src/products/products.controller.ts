import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductsResponseDto } from './dto/products.response.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/user-role.enum.js';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { ApiOkResponse } from '@nestjs/swagger';
import { RecordImportDto } from './dto/record-import.dto.js';
import { RecordExportDto } from './dto/record-export.dto.js';

@UseGuards(AuthGuard, RolesGuard)
@Roles(UserRole.admin)
@Controller('api/products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  // @Roles(UserRole.accountant)
  @ApiOkResponse({ type: [ProductsResponseDto] })
  @Roles(UserRole.accountant, UserRole.warehouse)
  @Get()
  async findAll() {
    const products = await this.service.findProducts();
    return products.map((product) => new ProductsResponseDto(product));
  }

  @ApiOkResponse({ type: ProductsResponseDto })
  @Roles(UserRole.accountant, UserRole.warehouse)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const product = await this.service.findOneProduct(id);
    return new ProductsResponseDto(product);
  }

  @ApiOkResponse({ type: ProductsResponseDto })
  @Roles(UserRole.accountant)
  @Post()
  async createProduct(@Body() dto: CreateProductDto) {
    const newProduct = await this.service.createProduct(dto);
    return new ProductsResponseDto(newProduct);
  }

  @Patch(':id')
  async updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
  ) {
    return await this.service.updateProduct(id, dto);
  }

  @Roles(UserRole.accountant)
  @Delete(':id')
  async deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return await this.service.deleteProduct(id);
  }

  @Roles(UserRole.accountant)
  @Patch(':id/import')
  async recordImport(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RecordImportDto,
  ) {
    return await this.service.recordImport(id, dto);
  }

  @Roles(UserRole.warehouse)
  @Patch(':id/export')
  async recordExport(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RecordExportDto,
  ) {
    return await this.service.recordExport(id, dto);
  }
}
