// src/app/features/products/products.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductFormComponent } from './components/product-form/product-form.component';

@NgModule({
  declarations: [
    ProductPageComponent,
    ProductListComponent,
    ProductCardComponent,
    ProductFormComponent,
  ],
  imports: [CommonModule, FormsModule],
  exports: [ProductPageComponent], // Exportar si se usa en otros módulos
})
export class ProductsModule {}