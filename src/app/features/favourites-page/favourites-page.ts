import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavouritesService } from '../../core/Services/favourites-service';
import { ToastService } from '../../core/Services/toast-service';
import { ProductsInterface } from '../../core/Models/products-interface';
import { CartService } from '../../core/Services/cart-service';

@Component({
  selector: 'app-favourites-page',
  imports: [RouterLink],
  templateUrl: './favourites-page.html',
  styleUrl: './favourites-page.css',
})
export class FavouritesPage implements OnInit {
  favService = inject(FavouritesService);
  cartService = inject(CartService);
  products = signal<ProductsInterface[]>([]);
  favCount = signal<number>(0);
  toast = inject(ToastService);

  ngOnInit(): void {
    this.getFavourites();
  }

  getFavourites() {
    this.favService.getFavourites().subscribe({
      next: (res) => {
        this.products.set(res.data);
        this.favCount.set(res.count);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removeProduct(productId: string) {
    this.favService.removeProductFromFavourites(productId).subscribe({
      next: (res) => {
        this.getFavourites();
        this.toast.show(res.message, 'success');
      },
      error: (err) => {
        console.log(err);
        this.toast.show(err.message, 'error');
      },
    });
  }

  addToCart(productId: string) {
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toast.show(res.message, 'success');
      },
      error: (err) => {
        console.log(err);
        this.toast.show(err.message, 'error');
      },
    });
  }
}
