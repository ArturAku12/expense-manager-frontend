import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';

import { GlobalErrorHandler } from './global-error-handler.service';
import { NotificationService } from './notification.service';

describe('GlobalErrorHandler', () => {
  let handler: GlobalErrorHandler;
  let notifier: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    notifier = jasmine.createSpyObj('NotificationService', ['showError']);
    TestBed.configureTestingModule({
      providers: [
        GlobalErrorHandler,
        { provide: NotificationService, useValue: notifier },
      ],
    });
    handler = TestBed.inject(GlobalErrorHandler);
  });

  it('should notify on offline HttpErrorResponse', () => {
    spyOnProperty(window.navigator, 'onLine').and.returnValue(false);
    handler.handleError(new HttpErrorResponse({ status: 0 }));
    expect(notifier.showError).toHaveBeenCalledWith(
      'No Internet connection. Please check your network.'
    );
  });

  it('should notify with error message for generic Error', () => {
    handler.handleError(new Error('boom'));
    expect(notifier.showError).toHaveBeenCalledWith('boom');
  });
});
