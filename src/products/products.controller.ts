import {
  Controller,
  Get,
  Post,
  Body,
  HttpCode,
  Param,
  Put,
  Patch,
  Delete,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Products } from 'models/products.model';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Get()
  getProducts(): Products[] {
    return this.productService.getAllProducts();
  }

  @Get(':id')
  getProduct(@Param('id') id: string) {
    return this.productService.getProduct(id);
  }

  @Post()
  @HttpCode(201)
  addProducts(
    @Body('title') pTitle: string,
    @Body('description') pDesc: string,
    @Body('price') pPrice: number,
  ) {
    const returnId = this.productService.insertProduct(pTitle, pDesc, pPrice);

    return {
      id: returnId,
    };
  }

  @Put(':id')
  updateProduct(@Param('id') id: string, @Body() productData: Products) {
    const updatedProduct = this.productService.updateProduct(id, productData);
    return updatedProduct;
  }
  @Patch(':id')
  partialUpdate(@Param('id') id: string, @Body() productData: Products) {
    const updatedProduct = this.productService.partialUpdate(id, productData);
    return updatedProduct;
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    this.productService.deleteProduct(id);
    return { message: 'Product deleted successfully.' };
  }
}
