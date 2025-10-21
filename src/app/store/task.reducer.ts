import { createReducer, on } from '@ngrx/store';
import { TaskState, initialTaskState } from '../interfaces/task-state.interface';
import { loadTasks, loadTasksSuccess, loadTasksFailure, addTask, addTaskSuccess, addTaskFailure } from './task.actions';

export const taskReducer = createReducer(
  initialTaskState,
  
  on(loadTasks, (state): TaskState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(loadTasksSuccess, (state, { tasks }): TaskState => ({
    ...state,
    tasks: tasks,
    loading: false,
    error: null
  })),

  on(loadTasksFailure, (state, { error }): TaskState => ({
    ...state,
    loading: false,
    error: error
  })),

  on(addTask, (state): TaskState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(addTaskSuccess, (state, { task }): TaskState => ({
    ...state,
    tasks: [...state.tasks, task],
    loading: false,
    error: null
  })),

  on(addTaskFailure, (state, { error }): TaskState => ({
    ...state,
    loading: false,
    error: error
  }))
);