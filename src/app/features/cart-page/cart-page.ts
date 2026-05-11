import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from '../../core/Services/cart-service';
import { CartProductsInterface } from '../../core/Models/cart-products-interface';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-cart-page',
  imports: [RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage implements OnInit {
  cartService = inject(CartService);
  products = signal<CartProductsInterface[]>([]);
  CartPrice = signal<number>(0);
  cartId = signal<string>('');
  toast = inject(ToastService);
  router = inject(Router);

  ngOnInit(): void {
    this.getCartProducts();
  }

  getCartProducts() {
    this.cartService.getUserProducts().subscribe({
      next: (res) => {
        this.products.set(res.data.products);

        let total = 0;
        for (const product of res.data.products) {
          total += product.count;
        }
        this.cartService.cartCount.set(total);

        this.CartPrice.set(res.data.totalCartPrice);
        this.cartId.set(res.cartId);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  clearCart() {
    this.cartService.clearCart().subscribe({
      next: (res) => {
        console.log(res);
        this.getCartProducts();
        this.toast.show('All Products Are Removed Successfully', 'success');
      },
      error: (err) => {
        console.log(err);
        this.toast.show(err.message, 'error');
      },
    });
  }

  removeSpecicficProduct(productId: string) {
    this.cartService.removeProduct(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toast.show(res.message, 'success');
        this.getCartProducts();
      },
      error: (err) => {
        console.log(err);
        this.toast.show(err.message, 'error');
      },
    });
  }

  updateProductQuantity(productId: string, count: number) {
    this.cartService.updateProductQuantity(productId, count).subscribe({
      next: (res) => {
        console.log(res);
        this.toast.show(res.message, 'success');
        this.getCartProducts();
      },
      error: (err) => {
        console.log(err);
        this.toast.show(err.message, 'error');
      },
    });
  }

  continueToPayment() {
    this.router.navigate(['payment', this.cartId()]);
  }
}
