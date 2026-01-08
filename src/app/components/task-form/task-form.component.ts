import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as TaskActions from '../../store/task.actions';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})

export class TaskFormComponent {

  taskForm !: FormGroup;
  userEmail$: Observable<string | null>;

  

  constructor(private fb: FormBuilder, private store: Store<AppState>) {
    this.userEmail$ = this.store.select(state => state.user.email);

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: ['', Validators.required]
    });
  }


   

 onSubmit() {
  if (this.taskForm.valid) {
    this.store.select(state => state.user.email)
      .pipe(take(1)) // <-- prend seulement 1 valeur et auto-unsubscribe
      .subscribe(email => {
        if (!email) return;

        const task: Task = {
          id: Math.floor(Math.random() * 100000),
          title: this.taskForm.value.title,
          description: this.taskForm.value.description,
          priority: this.taskForm.value.priority,
          dueDate: new Date(this.taskForm.value.dueDate),
          completed: false,
          userEmail: email
        };

        console.log("Ajout de la tâche :", task);
        this.store.dispatch(TaskActions.addTask({ task }));
        this.taskForm.reset({ priority: 1 });
      });
  }
}

}
