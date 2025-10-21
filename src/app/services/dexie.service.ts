import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Task } from './task-api.service';

// Interface para Dexie (id opcional para auto-increment)
export interface TaskDB {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DexieService extends Dexie {
  tasks!: Table<TaskDB>;

  constructor() {
    super('TaskManagerDB');
    
    this.version(1).stores({
      tasks: '++id, title, description, completed'
    });
  }

  async saveTasks(tasks: Task[]): Promise<void> {
    await this.tasks.clear();
    // Convertir Task a TaskDB para Dexie
    const tasksForDB: TaskDB[] = tasks.map(task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed
    }));
    await this.tasks.bulkAdd(tasksForDB);
  }

  async getTasks(): Promise<Task[]> {
    const tasksFromDB = await this.tasks.toArray();
    // Convertir TaskDB a Task para la aplicación
    return tasksFromDB.map(task => ({
      id: task.id || 0, // Si no hay id, usar 0
      title: task.title,
      description: task.description,
      completed: task.completed
    }));
  }

  async addTask(task: Omit<Task, 'id'>): Promise<number> {
    const taskForDB: TaskDB = {
      title: task.title,
      description: task.description,
      completed: task.completed
    };
    return await this.tasks.add(taskForDB);
  }
}