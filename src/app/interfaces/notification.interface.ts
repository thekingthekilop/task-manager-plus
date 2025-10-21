import { InjectionToken } from '@angular/core';

export abstract class NotificationService {
  abstract showSuccess(message: string): void;
  abstract showError(message: string): void;
  abstract showInfo(message: string): void;
}

export const NOTIFICATION_SERVICE = new InjectionToken<NotificationService>('NotificationService');