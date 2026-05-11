import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class categoriesService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;

  getAllCategories(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/categories`);
  }

  getSpecificCategory(id: string): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/categories/${id}`);
  }

  getCategoryProducts(categoryId:string):Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/products?category[in]=${categoryId}`);
  }
}
