import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/login">Login</a>
      <a routerLink="/tasks">Tasks</a>
    </nav>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar {
      background: #007bff;
      padding: 1rem;
      margin-bottom: 2rem;
    }
    .navbar a {
      color: white;
      margin-right: 1rem;
      text-decoration: none;
    }
    .container {
      padding: 1rem;
    }
  `]
})
export class AppComponent {
  title = 'task-manager-plus';
}