import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { categoriesService } from '../../core/Services/categories-service';
import { ProductsInterface } from '../../core/Models/products-interface';
import { ProductCardComponent } from '../../shared/UI/product-card/product-card';
import { FavouritesService } from '../../core/Services/favourites-service';
import { CartService } from '../../core/Services/cart-service';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-specific-category',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './specific-category.html',
  styleUrl: './specific-category.css',
})
export class SpecificCategory {
  private service = inject(categoriesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private favService = inject(FavouritesService);
  private cartService = inject(CartService);
  toast = inject(ToastService);

  categoryProducts = signal<ProductsInterface[] | null>(null);
  categoryName = signal<string>('');

  ngOnInit(): void {
    const categoryId = this.route.snapshot.paramMap.get('id');

    if (categoryId) {
      this.getProducts(categoryId);
      this.getCategoryName(categoryId);
    }
  }

  getCategoryName(id: string) {
    this.service.getSpecificCategory(id).subscribe({
      next: (res) => {
        this.categoryName.set(res.data.name);
      },
      error: (err) => console.log(err),
    });
  }

  getProducts(categoryId: string) {
    this.service.getCategoryProducts(categoryId).subscribe({
      next: (res) => {
        this.categoryProducts.set(res.data);
      },
      error: (err) => {
        console.log(err)
      }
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
