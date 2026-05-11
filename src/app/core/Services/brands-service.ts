import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BrandsService {
  myHttp = inject(HttpClient)
  baseUrl = environment.baseUrl;

  getAllBrands():Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/brands`)
  }
  getSpecificBrand(id:string):Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/brands/${id}`)
  }

  getBrandProducts(brandId:string):Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/products?brand=${brandId}`);
  }
}
