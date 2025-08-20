import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { NotificationService } from './notification.service';
import { httpErrorInterceptor } from './http-error.interceptor';

describe('httpErrorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let notifier: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    notifier = jasmine.createSpyObj('NotificationService', ['showError']);
    TestBed.configureTestingModule({
      providers: [
        { provide: NotificationService, useValue: notifier },
        provideHttpClient(withInterceptors([httpErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should notify on network error', () => {
    http.get('/data').subscribe({
      next: () => fail('should error'),
      error: () => {},
    });
    const req = httpMock.expectOne('/data');
    req.error(new ProgressEvent('error'));
    expect(notifier.showError).toHaveBeenCalledWith(
      'Network error. Please check your connection.'
    );
  });

  it('should notify with server message', () => {
    http.get('/data').subscribe({
      next: () => fail('should error'),
      error: () => {},
    });
    const req = httpMock.expectOne('/data');
    req.flush({ message: 'Server down' }, { status: 500, statusText: 'Server Error' });
    expect(notifier.showError).toHaveBeenCalledWith('Server down');
  });
});
