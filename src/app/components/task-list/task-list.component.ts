import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../../models/task.model';
import * as TaskActions from '../../store/task.actions';
import { selectUserTasks } from '../../store/task.selectors';
import { AppState } from '../../store/app.state';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})


export class TaskListComponent {

   tasks$: Observable<Task[]>;

 constructor(private store: Store<AppState>) {
  this.tasks$ = this.store.select(selectUserTasks);
}
  toggleTask(id: number) {
    this.store.dispatch(TaskActions.toggleTask({ id }));
  }

  deleteTask(id: number) {
    this.store.dispatch(TaskActions.deleteTask({ id }));
  }
}

