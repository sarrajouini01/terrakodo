import { createSelector } from '@ngrx/store';
import { AppState } from './app.state';

export const selectTasks = (state: AppState) => state.tasks?.tasks || [];
export const selectUserEmail = (state: AppState) => state.user.email || null;

export const selectUserTasks = createSelector(
  selectTasks,
  selectUserEmail,
  (tasks, email) => {
    console.log("Tasks dans selectUserTasks :", tasks, "Email :", email);
    return tasks.filter(t => t.userEmail === email);
  }
);
