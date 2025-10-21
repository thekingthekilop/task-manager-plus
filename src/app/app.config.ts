import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideHttpClient } from '@angular/common/http';
import { AuthGuard } from './guards/auth.guard';
import { APP_CONFIG, DEFAULT_APP_CONFIG } from './config/app.config';
import { NotificationService } from './interfaces/notification.interface';
import { ToastService } from './services/toast.service';
import { LoggerService } from './services/logger.service';
import { AdvancedLoggerService } from './services/advanced-logger.service';
import { taskReducer } from './store/task.reducer';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login/login.component').then(c => c.LoginComponent) 
  },
  { 
    path: 'tasks', 
    loadComponent: () => import('./components/task-list/task-list.component').then(c => c.TaskListComponent),
    canActivate: [AuthGuard]
  }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // ✅ REQUISITO 8: Configurar Redux store con el reducer
    provideStore({ tasks: taskReducer }),
    provideHttpClient(),
    AuthGuard,
    { provide: APP_CONFIG, useValue: DEFAULT_APP_CONFIG },
    { provide: NotificationService, useClass: ToastService },
    AdvancedLoggerService,
    { provide: LoggerService, useExisting: AdvancedLoggerService }
  ]
};