import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class UserService {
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

  getUser(name: string): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users?name=${name}`);
  }

  updateData(data: any): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/users/updateMe`, data, {
      headers: { token: this.token() },
    });
  }

  updatePassword(data: any): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/users/changeMyPassword`, data, {
      headers: { token: this.token() },
    });
  }
}
