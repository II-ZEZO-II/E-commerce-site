import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;

  getAllProducts():Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/products`);
  }

  getSpecificProduct(id:string):Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/products/${id}`);
  }
}
