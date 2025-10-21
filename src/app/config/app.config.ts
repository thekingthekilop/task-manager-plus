import { InjectionToken } from '@angular/core';
import { AppConfig } from '../interfaces/app-config.interface';

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

export const DEFAULT_APP_CONFIG: AppConfig = {
  apiUrl: 'http://localhost:3000/api',
  appName: 'Task Manager Plus',
  version: '1.0.0',
  maxTasks: 100
};