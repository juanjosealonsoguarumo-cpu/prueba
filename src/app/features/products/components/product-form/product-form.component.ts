import { Component, EventEmitter, Output } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent {
  nombre: string = '';
  precio: number = 0;
  isEditing: boolean = false;
  editingId: number | null = null;

  @Output() onProductAdded = new EventEmitter<void>(); // Evento para notificar

  constructor(private productService: ProductService) {}

  onSubmit(): void {
    if (this.isEditing && this.editingId !== null) {
      this.productService.updateProduct(this.editingId, {
        nombre: this.nombre,
        precio: this.precio,
      });
    } else {
      this.productService.createProduct({
        nombre: this.nombre,
        precio: this.precio,
      });
    }
    this.resetForm();
    this.onProductAdded.emit(); // Emitir evento al agregar/actualizar
  }

  resetForm(): void {
    this.nombre = '';
    this.precio = 0;
    this.isEditing = false;
    this.editingId = null;
  }

  isFormValid(): boolean {
    return this.nombre.trim() !== '' && this.precio > 0;
  }
}