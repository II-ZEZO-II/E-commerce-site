import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, signal, PLATFORM_ID } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  myHttp = inject(HttpClient);
  baseUrl = environment.baseUrl;
  isLogged = signal<boolean>(false);
  platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)){
      if (localStorage.getItem('userToken')) {
        this.isLogged.set(true);
      }
    }
  }

  signUp(form:any):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/auth/signup`, form);
  }
  signIn(form:any):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/auth/signin`, form);
  }
  forgetPass(form:any):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/auth/forgotPasswords`, form);
  }
  verifyCode(form:any):Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/auth/verifyResetCode`, form);
  }
  resetPass(form:any):Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/auth/resetPassword`, form);
  }
}
