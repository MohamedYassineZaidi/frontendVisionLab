import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UploadComponent } from './pages/upload/upload.component';
import { AIDetectorComponent } from './pages/ai-detector/ai-detector.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
  // Public routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: 'dashboard/upload', pathMatch: 'full' },

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'upload', component: UploadComponent },
      { path: 'detect-ai', component: AIDetectorComponent },
    ],
  },

  { path: '**', redirectTo: 'dashboard/upload' }
];
