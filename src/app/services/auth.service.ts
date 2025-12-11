import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  API = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  register(data: any) {
  return this.http.post('http://127.0.0.1:8000/api/auth/register/', data);
}


  login(data: any) {
  return this.http.post('http://127.0.0.1:8000/api/auth/login/', data);
}

  logout(refresh: string) {
    return this.http.post(`${this.API}/auth/logout/`, { refresh });
  }
}
