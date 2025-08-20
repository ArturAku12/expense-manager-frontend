import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/error/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notifications">
      @for (notification of notificationService.notificationsSignal(); track notification.id) {
        <div class="notification">
          <span>{{ notification.message }}</span>
          <button (click)="notificationService.remove(notification.id)">×</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .notifications {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
    }

    .notification {
      background: #f87171;
      color: white;
      padding: 12px 16px;
      margin-bottom: 8px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      gap: 12px;
      max-width: 300px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .notification button {
      background: none;
      border: none;
      color: white;
      font-size: 16px;
      cursor: pointer;
    }
  `]
})
export class NotificationComponent {
  notificationService = inject(NotificationService);
}
