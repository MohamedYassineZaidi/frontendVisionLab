import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMsg = '';

    const body = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password,
    };

    this.auth.login(body).subscribe({
      next: (res: any) => {
        this.loading = false;
        // store tokens
        localStorage.setItem('access', res.access);
        localStorage.setItem('refresh', res.refresh);
        // go to upload page after login
        this.router.navigate(['/upload']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg =
          err?.error?.detail ||
          err?.error?.error ||
          'Invalid username or password';
      },
    });
  }
}
