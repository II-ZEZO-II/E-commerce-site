import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/Services/products-service';
import { ProductsInterface } from '../../core/Models/products-interface';
import { FavouritesService } from '../../core/Services/favourites-service';
import { CartService } from '../../core/Services/cart-service';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-product-details-page',
  imports: [],
  templateUrl: './product-details-page.html',
  styleUrl: './product-details-page.css',
})
export class ProductDetailsPage implements OnInit {
  productService = inject(ProductsService);
  route = inject(ActivatedRoute);
  product = signal<ProductsInterface | null>(null);
  favService = inject(FavouritesService);
  cartService = inject(CartService);
  toast = inject(ToastService);

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');

    if (productId) {
      this.getProduct(productId);
    }
  }

  getProduct(productId: string) {
    this.productService.getSpecificProduct(productId).subscribe({
      next: (res) => {
        this.product.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  fullStars = computed(() => {
    return Math.floor(this.product()?.ratingsAverage || 0);
  });
  hasHalfStar = computed(() => {
    const rating = this.product()?.ratingsAverage || 0;
    return rating % 1 >= 0.5;
  });

  addToCart(productId: string) {
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        this.toast.show(res.message, 'success');
      },
      error: () => {
        this.toast.show('Login First', 'error');
      },
    });
  }

  addToFavourites(productId: string) {
    this.favService.addProductToFavourites(productId).subscribe({
      next: (res) => {
        this.toast.show(res.message, 'success');
      },
      error: () => {
        this.toast.show('Login First', 'error');
      },
    });
  }
}
