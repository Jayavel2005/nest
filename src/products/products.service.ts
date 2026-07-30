import { Injectable, NotFoundException } from '@nestjs/common';
import { Products } from 'models/products.model';
import { v7 as uuidv7 } from 'uuid';

@Injectable()
export class ProductsService {
  private products: Products[] = [];

  insertProduct(title: string, desc: string, price: number): string {
    const id = uuidv7();
    const newProduct = new Products(id, title, desc, price);

    this.products.push(newProduct);

    return id;
  }

  getAllProducts(): Products[] {
    return [...this.products];
  }

  getProduct(id: string) {
    const [product] = this.findProduct(id);
    if (!product) {
      throw new NotFoundException();
    }
    return {
      ...product,
    };
  }

  updateProduct(
    id: string,
    productData: {
      title: string;
      description: string;
      price: number;
    },
  ) {
    const [product, index] = this.findProduct(id);

    const updatedProduct = {
      ...product,
      ...productData,
    };

    this.products[index] = updatedProduct;

    return updatedProduct;
  }

  private findProduct(id: string): [Products, number] {
    const productIndex = this.products.findIndex((prod) => prod.id === id);

    if (productIndex === -1) throw new NotFoundException();
    return [this.products[productIndex], productIndex];
  }

  partialUpdate(
    id: string,
    productdata: {
      title?: string;
      description?: string;
      price?: number;
    },
  ) {
    const [product, index] = this.findProduct(id);

    const updatedProduct = {
      ...product,
      ...productdata,
    };
    this.products[index] = updatedProduct;

    return updatedProduct;
  }
  deleteProduct(id: string) {
    const [product, index] = this.findProduct(id);
    if (!product) {
      throw new NotFoundException();
    }
    this.products.splice(index, 1);
  }
}
