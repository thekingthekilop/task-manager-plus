import { Injectable } from '@angular/core';
import { NotificationService } from '../interfaces/notification.interface';

@Injectable({
  providedIn: 'root'
})
export class ToastService extends NotificationService {
  
  showSuccess(message: string): void {
    console.log('✅ SUCCESS:', message);
    // En una aplicación real, aquí mostraríamos un toast
    alert(`✅ ${message}`);
  }

  showError(message: string): void {
    console.log('❌ ERROR:', message);
    alert(`❌ ${message}`);
  }

  showInfo(message: string): void {
    console.log('ℹ️ INFO:', message);
    alert(`ℹ️ ${message}`);
  }
}