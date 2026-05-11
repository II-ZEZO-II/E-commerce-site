import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AddressService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;
  platform = inject(PLATFORM_ID);
  token = signal<string>('');
  constructor() {
    if (isPlatformBrowser(this.platform)) {
      if (localStorage.getItem('userToken')) {
        this.token.set(localStorage.getItem('userToken') as string);
      }
    }
  }

  getAddresses(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/addresses`, {
      headers: { token: this.token() },
    });
  }

  deleteAddress(addressId: string): Observable<any> {
    return this.myHttp.delete(`${this.baseUrl}/addresses/${addressId}`, {
      headers: { token: this.token() },
    });
  }

  addAddress(data: any): Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/addresses`, data, {
      headers: { token: this.token() },
    });
  }
}
