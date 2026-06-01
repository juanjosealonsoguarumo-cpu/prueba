// src/app/features/products/components/product-card/product-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../../../core/services/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() onDelete = new EventEmitter<number>();

  deleteProduct(): void {
    this.onDelete.emit(this.product.id);
  }
}