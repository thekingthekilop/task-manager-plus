import { Injectable } from '@angular/core';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class AdvancedLoggerService extends LoggerService {
  
  private logCount = 0;

  override log(message: string): void {
    this.logCount++;
    console.log(`🔵 ADVANCED LOG [${this.logCount}]: ${message} - ${new Date().toISOString()}`);
  }

  override error(message: string): void {
    this.logCount++;
    console.error(`🔴 ADVANCED ERROR [${this.logCount}]: ${message} - ${new Date().toISOString()}`);
  }

  override warn(message: string): void {
    this.logCount++;
    console.warn(`🟡 ADVANCED WARN [${this.logCount}]: ${message} - ${new Date().toISOString()}`);
  }

  getLogCount(): number {
    return this.logCount;
  }
}