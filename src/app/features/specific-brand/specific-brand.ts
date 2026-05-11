import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { BrandsService } from '../../core/Services/brands-service';
import { ProductsInterface } from '../../core/Models/products-interface';
import { ProductCardComponent } from '../../shared/UI/product-card/product-card';
import { FavouritesService } from '../../core/Services/favourites-service';
import { CartService } from '../../core/Services/cart-service';
import { ToastService } from '../../core/Services/toast-service';

@Component({
  selector: 'app-specific-brand',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './specific-brand.html',
  styleUrl: './specific-brand.css',
})
export class SpecificBrand {
  productService = inject(BrandsService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  favService = inject(FavouritesService);
  cartService = inject(CartService);
  toast = inject(ToastService);

  brandProducts = signal<ProductsInterface[] | null>(null);
  brandName = signal<string>('');

  ngOnInit(): void {
    const brandId = this.route.snapshot.paramMap.get('id');

    if (brandId) {
      this.getProducts(brandId);
      this.getBrandName(brandId);
    }
  }

  getBrandName(id: string) {
    this.productService.getSpecificBrand(id).subscribe({
      next: (res) => {
        this.brandName.set(res.data.name);
      },
      error: (err) => console.log(err),
    });
  }

  getProducts(brandId: string) {
    this.productService.getBrandProducts(brandId).subscribe({
      next: (res) => {
        this.brandProducts.set(res.data);
      },
      error: (err) => console.log(err),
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
