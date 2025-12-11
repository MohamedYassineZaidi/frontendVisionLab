import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-ai-detector',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './ai-detector.component.html',
  styleUrls: ['./ai-detector.component.css'],
})
export class AIDetectorComponent {
  selectedFile: File | null = null;
  previewUrl: string | null = null;

  loading = false;
  error = '';
  result: any = null;

  private API_URL = 'http://127.0.0.1:8000/api/image/detect-ai/';

  constructor(private http: HttpClient) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.error = '';
      this.result = null;

      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  detectAI() {
    if (!this.selectedFile) return;

    const token = localStorage.getItem('access'); // JWT saved after login

    if (!token) {
      this.error = 'You must be logged in.';
      return;
    }

    const formData = new FormData();
    formData.append('image', this.selectedFile);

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
        this.error =
          err?.error?.error ||
          err?.error?.detail ||
          'AI detection failed';
        this.loading = false;
      },
    });
  }
}
