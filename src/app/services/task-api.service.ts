import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';
import { AppConfig } from '../interfaces/app-config.interface';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {

  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private config: AppConfig
  ) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.config.apiUrl}/tasks`);
  }

  addTask(task: Omit<Task, 'id' | 'completed'>): Observable<Task> {
    return this.http.post<Task>(`${this.config.apiUrl}/tasks`, task);
  }
}