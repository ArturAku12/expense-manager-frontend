import { ErrorHandler, Injectable, Injector } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from './notification.service';
 
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private injector: Injector) {}

  handleError(error: unknown): void {
    const notifier = this.injector.get(NotificationService);

    let message = 'An unexpected error occurred.';

    if (error instanceof HttpErrorResponse) {
      if (!navigator.onLine) {
        message = 'No Internet connection. Please check your network.';
      } else if (error.error?.message) {
        message = error.error.message;
      } else {
        message = error.message;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    notifier.showError(message);
  }
}
