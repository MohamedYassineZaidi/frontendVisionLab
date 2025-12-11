import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css'],
})
export class UploadComponent {
  selectedFile: File | null = null;
  previewUrl: string | null = null;   // 👈 simple string, NOT observable

  loading = false;
  error = '';
  result: any = null;

  private API_URL = 'http://127.0.0.1:8000/api/image/analyze/';

  constructor(private http: HttpClient) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.error = '';
      this.result = null;

      // 🔍 Create preview URL
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  uploadImage() {
    if (!this.selectedFile) return;

    const token = localStorage.getItem('access'); // JWT from login

    if (!token) {
      this.error = 'You must be logged in.';
      return;
    }

    const formData = new FormData();
    formData.append('image', this.selectedFile); // 🔥 MUST be "image" for Django

    this.loading = true;
    this.error = '';
    this.result = null;

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http.post(this.API_URL, formData, { headers }).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error =
          err?.error?.error ||
          err?.error?.detail ||
          'Upload failed';
      },
    });
  }
}
