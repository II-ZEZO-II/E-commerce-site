import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductsInterface } from '../../../core/Models/products-interface';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCardComponent {
  @Input() product!: ProductsInterface;

  @Output() addToCartEvent = new EventEmitter<string>();
  @Output() addToFavEvent = new EventEmitter<string>();
  @Output() viewProductEvent = new EventEmitter<string>();

  addToCart(id: string) {
    this.addToCartEvent.emit(id);
  }

  addToFavourites(id: string) {
    this.addToFavEvent.emit(id);
  }

  showProduct(id: string) {
    this.viewProductEvent.emit(id);
  }
}
