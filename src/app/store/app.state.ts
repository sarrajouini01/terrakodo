import { TaskState } from './task.reducer';
import { UserState } from './user.reducer';

export interface AppState {
  user: UserState;
  tasks: TaskState;
}
