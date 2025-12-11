import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UploadComponent } from '../upload/upload.component';
import { AIDetectorComponent } from '../ai-detector/ai-detector.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    UploadComponent,
    AIDetectorComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {

  constructor(private auth: AuthService, private router: Router) {}  // <-- Router injected

  logout() {
    const refresh = localStorage.getItem('refresh');
    if (refresh) {
      this.auth.logout(refresh).subscribe({
        next: () => this.finishLogout(),
        error: () => this.finishLogout() // log out even if API fails
      });
    } else {
      this.finishLogout();
    }
  }

  private finishLogout() {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    this.router.navigate(['/login']); // <-- navigate after logout
  }
}
