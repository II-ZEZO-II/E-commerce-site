import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';
import { ProductsInterface } from '../Models/products-interface';
import { ToastService } from './toast-service';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class FavouritesService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;
  token = signal<string>('');
  platform = inject(PLATFORM_ID);
  constructor() {
    if (isPlatformBrowser(this.platform)) {
      if (localStorage.getItem('userToken')) {
        this.token.set(localStorage.getItem('userToken') as string);
      }
    }
  }

  getFavourites():Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/wishlist`,{headers:{token: this.token()}});
  }

  addProductToFavourites(productId:string):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/wishlist`, { productId: productId } , {headers:{token:this.token()}});
  }

  removeProductFromFavourites(productId:string):Observable<any> {
    return this.myHttp.delete(`${this.baseUrl}/wishlist/${productId}`,{headers:{token:this.token()}})
  }
}
