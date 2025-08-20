import { Component, signal } from '@angular/core';
import { Home } from './components/home/home';
import { NotificationComponent } from './components/notification/notification.component';

@Component({
  selector: 'app-root',
  imports: [Home, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('expense-manager-riverty-frontend');
}
