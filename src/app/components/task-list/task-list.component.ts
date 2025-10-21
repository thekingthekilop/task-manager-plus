import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { LoggerService } from '../../services/logger.service';
import { TaskApiService, Task } from '../../services/task-api.service';
import { DexieService } from '../../services/dexie.service';
import { loadTasks, loadTasksSuccess, loadTasksFailure, addTask, addTaskSuccess, addTaskFailure } from '../../store/task.actions';
import { TaskState } from '../../interfaces/task-state.interface';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="task-list">
      <h2>Task List</h2>
      <p>Welcome, {{ username }}!</p>
      <button (click)="logout()" class="btn btn-secondary">Logout</button>
      
      <!-- Formulario para agregar tareas -->
      <div class="add-task-form">
        <h3>Add New Task</h3>
        <input 
          type="text" 
          [(ngModel)]="newTaskTitle" 
          placeholder="Task title" 
          class="form-control"
        >
        <input 
          type="text" 
          [(ngModel)]="newTaskDescription" 
          placeholder="Task description" 
          class="form-control"
        >
        <button 
          (click)="onAddTask()" 
          class="btn btn-primary"
          [disabled]="!newTaskTitle || !newTaskDescription"
        >
          Add Task
        </button>
      </div>
      
      <div class="db-info">
        <small>Tasks loaded from: {{ dataSource }}</small>
        <small>Total tasks: {{ (tasks$ | async)?.length }}</small>
      </div>
      
      <div class="loading" *ngIf="loading$ | async">Loading tasks...</div>
      
      <div class="task-item" *ngFor="let task of (tasks$ | async)">
        <h3 [class.completed]="task.completed">{{ task.title }}</h3>
        <p>{{ task.description }}</p>
        <small>Status: {{ task.completed ? 'Completed' : 'Pending' }}</small>
      </div>
      
      <div *ngIf="(loading$ | async) === false && (tasks$ | async)?.length === 0">
        <p>No tasks available.</p>
      </div>

      <div *ngIf="error$ | async as error" class="error">
        Error loading tasks: {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .task-list {
      max-width: 600px;
      margin: 0 auto;
    }
    .task-item {
      border: 1px solid #ddd;
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 4px;
    }
    .completed {
      text-decoration: line-through;
      color: #888;
    }
    .btn {
      padding: 0.5rem 1rem;
      margin-bottom: 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-primary {
      background: #007bff;
      color: white;
    }
    .btn-secondary {
      background: #6c757d;
      color: white;
    }
    .btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .loading {
      color: #007bff;
      margin: 1rem 0;
    }
    .error {
      color: red;
      margin: 1rem 0;
    }
    .db-info {
      background: #f8f9fa;
      padding: 0.5rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    .db-info small {
      display: block;
      color: #666;
    }
    .add-task-form {
      border: 1px solid #ddd;
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 4px;
    }
    .form-control {
      width: 100%;
      padding: 0.5rem;
      margin-bottom: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
  `]
})
export class TaskListComponent implements OnInit {
  username: string | null = '';
  tasks$: Observable<Task[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  dataSource: string = 'Loading...';
  newTaskTitle: string = '';
  newTaskDescription: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private logger: LoggerService,
    private taskApiService: TaskApiService,
    private dexieService: DexieService,
    private store: Store<{ tasks: TaskState }>
  ) {
    this.username = this.authService.getUsername();
    this.tasks$ = this.store.select(state => state.tasks.tasks);
    this.loading$ = this.store.select(state => state.tasks.loading);
    this.error$ = this.store.select(state => state.tasks.error);
  }

  async ngOnInit() {
    await this.loadTasks();
  }

  async loadTasks() {
    this.store.dispatch(loadTasks());
    
    try {
      const tasks = await this.taskApiService.getTasks().toPromise();
      
      if (tasks) {
        await this.dexieService.saveTasks(tasks);
        this.store.dispatch(loadTasksSuccess({ tasks }));
        this.dataSource = 'API + Dexie DB';
        this.logger.log(`Loaded ${tasks.length} tasks from API and saved to Dexie`);
      }
    } catch (error: any) {
      this.logger.error('API failed, trying Dexie DB: ' + error.message);
      
      try {
        const localTasks = await this.dexieService.getTasks();
        this.store.dispatch(loadTasksSuccess({ tasks: localTasks }));
        this.dataSource = 'Dexie DB (Offline)';
        this.logger.log(`Loaded ${localTasks.length} tasks from Dexie DB`);
      } catch (dexieError: any) {
        this.store.dispatch(loadTasksFailure({ error: dexieError.message }));
        this.logger.error('Both API and Dexie failed: ' + dexieError.message);
      }
    }
  }

  async onAddTask() {
    if (!this.newTaskTitle || !this.newTaskDescription) return;

    const newTaskData = {
      title: this.newTaskTitle,
      description: this.newTaskDescription
    };

    this.store.dispatch(addTask({ task: newTaskData }));

    try {
      // ✅ REQUISITO 10: Sincronización API + Dexie
      // 1. Primero intentamos agregar a la API
      const apiTask = await this.taskApiService.addTask(newTaskData).toPromise();
      
      if (apiTask) {
        // 2. Luego guardamos en Dexie
        await this.dexieService.addTask(apiTask);
        
        // 3. Actualizamos el estado de Redux
        this.store.dispatch(addTaskSuccess({ task: apiTask }));
        
        this.logger.log(`Task "${apiTask.title}" added successfully to API and Dexie`);
        
        // Limpiar formulario
        this.newTaskTitle = '';
        this.newTaskDescription = '';
      }
    } catch (error: any) {
      this.logger.error('Failed to add task to API, trying Dexie only: ' + error.message);
      
      try {
        // Si falla la API, guardamos solo en Dexie
        const taskId = await this.dexieService.addTask({
          ...newTaskData,
          completed: false
        });
        
        const localTask: Task = {
          id: taskId as number,
          title: newTaskData.title,
          description: newTaskData.description,
          completed: false
        };
        
        this.store.dispatch(addTaskSuccess({ task: localTask }));
        this.logger.log(`Task "${localTask.title}" added to Dexie DB (offline mode)`);
        
        // Limpiar formulario
        this.newTaskTitle = '';
        this.newTaskDescription = '';
      } catch (dexieError: any) {
        this.store.dispatch(addTaskFailure({ error: dexieError.message }));
        this.logger.error('Failed to add task to both API and Dexie: ' + dexieError.message);
      }
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}