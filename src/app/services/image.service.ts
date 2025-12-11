import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImageService {

  API = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  analyze(file: File) {
    const formData = new FormData();
    formData.append('image', file);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('access')}`
    });

    return this.http.post(`${this.API}/image/analyze/`, formData, { headers });
  }
}
