import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  loading: boolean = false;
  error: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    if (!this.username || !this.password) {
      this.error = 'Please enter username and password';
      return;
    }

    this.loading = true;
    this.error = '';

    const request: LoginRequest = {
      username: this.username,
      password: this.password
    };

    this.authService.login(request).subscribe({
      next: () => {
        this.loading = false;
        const currentUser = this.authService.getCurrentUser();
        console.log('Current user after login:', currentUser);
        console.log('User role:', currentUser?.role);
        
        // Check for both 'ADMIN' and 'ROLE_ADMIN'
        if (currentUser?.role === 'ADMIN' || currentUser?.role === 'ROLE_ADMIN') {
          console.log('✅ ADMIN detected - Routing to admin dashboard');
          this.router.navigate(['/admin-dashboard']);
        } else {
          console.log('👤 USER detected - Routing to user dashboard');
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }

  navigateToSignup(): void {
    this.router.navigate(['/signup']);
  }
}
