import { Injectable, signal } from '@angular/core';
import { Notification } from '../../types/notification.interface';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notifications = signal<Notification[]>([]);
  readonly notificationsSignal = this.notifications.asReadonly();

  showError(message: string): void {
    const notification = {
      id: Math.random().toString(36).substr(2, 9),
      message,
    };
    this.notifications.update(notifications => [
      ...notifications,
      notification,
    ]);
  }

  remove(id: string): void {
    this.notifications.update(notifications =>
      notifications.filter(n => n.id !== id)
    );
  }
}
