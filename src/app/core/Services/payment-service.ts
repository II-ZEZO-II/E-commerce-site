import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;
  platform = inject(PLATFORM_ID);
  token = signal<string>('');
  userId = signal<string>('')
  constructor() {
    if (isPlatformBrowser(this.platform)) {
      if (localStorage.getItem('userToken')) {
        this.token.set(localStorage.getItem('userToken') as string);
      }
    }
  }
  verifyToken():Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/auth/verifyToken`,{headers:{token:this.token()}});
  }

  createOrder(form:any,cartId:string):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/orders/${cartId}`, { shippingAddress : form} , {headers:{token:this.token()}});
  }

  getUserOrders():Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/orders/user/${this.userId()}`);
  }
}
