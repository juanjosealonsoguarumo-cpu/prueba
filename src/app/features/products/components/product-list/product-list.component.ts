// src/app/features/products/components/product-list/product-list.component.ts
import { Component, ViewChild } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/services/product.model';
import { ProductFormComponent } from '../product-form/product-form.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent {
  products: Product[] = [];
  @ViewChild(ProductFormComponent) productForm!: ProductFormComponent;

  constructor(private productService: ProductService) {
    this.loadProducts();
  }

  loadProducts(): void {
    this.products = this.productService.getProducts();
  }

  onDeleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }

  // Método para cargar los datos del producto en el formulario
  onEditProduct(product: Product): void {
    this.productForm.nombre = product.nombre;
    this.productForm.precio = product.precio;
    this.productForm.isEditing = true;
    this.productForm.editingId = product.id;
  }
}