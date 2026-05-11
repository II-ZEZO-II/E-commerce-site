import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsInterface } from '../../core/Models/products-interface';
import { ProductsService } from '../../core/Services/products-service';
import { FavouritesService } from '../../core/Services/favourites-service';
import { CartService } from '../../core/Services/cart-service';
import { ToastService } from '../../core/Services/toast-service';
import { ProductCardComponent } from '../../shared/UI/product-card/product-card';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './shop-page.html',
  styleUrl: './shop-page.css',
})
export class ShopPage implements OnInit {
  productsService = inject(ProductsService);
  router = inject(Router);
  favService = inject(FavouritesService);
  cartService = inject(CartService);
  toast = inject(ToastService);

  products = signal<ProductsInterface[]>([]);

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.products.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  showProduct(id: string) {
    this.router.navigate(['/product-details', id]);
  }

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
