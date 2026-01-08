import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from './store/app.state';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend-angular';
  constructor(private store: Store<AppState>) {
  this.store.select(state => state.tasks).subscribe(t => console.log("STATE tasks:", t));
}

}
