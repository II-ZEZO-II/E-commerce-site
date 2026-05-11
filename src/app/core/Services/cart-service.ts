import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl_V2;
  token = signal<string>('');
  platform = inject(PLATFORM_ID);
  cartCount = signal<number>(0);

  constructor() {
    if (isPlatformBrowser(this.platform)) {
      if (localStorage.getItem('userToken')) {
        this.token.set(localStorage.getItem('userToken') as string);
      }
    }
  }

  getUserProducts(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/cart`, { headers: { token: this.token() } });
  }

  addProductToCart(productId: string): Observable<any> {
    return this.myHttp.post(
      `${this.baseUrl}/cart`,
      { productId: productId },
      { headers: { token: this.token() } },
    );
  }

  updateProductQuantity(productId: string, count: number): Observable<any> {
    return this.myHttp.put(
      `${this.baseUrl}/cart/${productId}`,
      { count: count },
      { headers: { token: this.token() } },
    );
  }

  applyCoupon(coupoName: string): Observable<any> {
    return this.myHttp.put(
      `${this.baseUrl}/cart/applyCoupon`,
      { couponName: coupoName },
      { headers: { token: this.token() } },
    );
  }

  removeProduct(productId: string): Observable<any> {
    return this.myHttp.delete(`${this.baseUrl}/cart/${productId}`, {
      headers: { token: this.token() },
    });
  }

  clearCart(): Observable<any> {
    return this.myHttp.delete(`${this.baseUrl}/cart`, { headers: { token: this.token() } });
  }
}
