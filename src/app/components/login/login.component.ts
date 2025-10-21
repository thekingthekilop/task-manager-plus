import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoggerService } from '../../services/logger.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <h2>Login</h2>
      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Username:</label>
          <input type="text" formControlName="username" class="form-control">
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" formControlName="password" class="form-control">
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="!loginForm.valid">
          Login
        </button>
        <div *ngIf="loginError" class="error">
          Login failed. Please try again.
        </div>
      </form>
    </div>
  `,
  styles: [`
    .login-container {
      max-width: 400px;
      margin: 0 auto;
      padding: 2rem;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-control {
      width: 100%;
      padding: 0.5rem;
    }
    .error {
      color: red;
      margin-top: 0.5rem;
    }
    .btn {
      padding: 0.5rem 1rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
  `]
})
export class LoginComponent {
  loginForm: any;
  loginError = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private logger: LoggerService // ✅ Inyectamos LoggerService (que usa AdvancedLoggerService por useExisting)
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
    this.logger.log('LoginComponent initialized'); // ✅ Esto usará AdvancedLoggerService
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      if (this.authService.login(username, password)) {
        this.logger.log(`User ${username} logged in successfully`); // ✅ Log avanzado
        this.router.navigate(['/tasks']);
      } else {
        this.logger.error('Login failed for user: ' + username); // ✅ Log avanzado
        this.loginError = true;
      }
    }
  }
}