// src/app/core/services/product.service.ts
import { Injectable } from '@angular/core';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [];

  constructor() {}

  // Obtener todos los productos
  getProducts(): Product[] {
    return [...this.products];
  }

  // Crear un producto
  createProduct(product: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      id: this.generateId(),
      ...product,
    };
    this.products.push(newProduct);
  }

  // Eliminar un producto por ID
  deleteProduct(id: number): void {
    this.products = this.products.filter((product) => product.id !== id);
  }

  // Actualizar un producto por ID
  updateProduct(id: number, updatedProduct: Omit<Product, 'id'>): void {
    this.products = this.products.map((product) =>
      product.id === id ? { id, ...updatedProduct } : product
    );
  }

  // Generar un ID único
  private generateId(): number {
    return this.products.length > 0
      ? Math.max(...this.products.map((p) => p.id)) + 1
      : 1;
  }
}