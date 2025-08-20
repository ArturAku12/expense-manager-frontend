import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { ExpenseService } from './expense.service';
import { ConfigService } from './config.service';
import { NotificationService } from './error/notification.service';

describe('ExpenseService', () => {
  let service: ExpenseService;
  let http: HttpTestingController;
  let notifierSpy: jasmine.SpyObj<NotificationService>;

  beforeEach(() => {
    notifierSpy = jasmine.createSpyObj('NotificationService', ['showError']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: ConfigService, useValue: { apiUrl: '/api' } },
        { provide: NotificationService, useValue: notifierSpy },
      ],
    });
    service = TestBed.inject(ExpenseService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should notify subscribers when expenses update', () => {
    let called = false;
    service.expenseUpdated$.subscribe(() => (called = true));
    service.notifyExpenseUpdate();
    expect(called).toBeTrue();
  });

  it('should handle deleteExpense 404 error', () => {
    service.deleteExpense('1').subscribe({
      next: () => fail('expected error'),
      error: () => {
        expect(notifierSpy.showError).toHaveBeenCalledWith('Expense not found.');
      },
    });

    const req = http.expectOne('/api/expense/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Expense not found.' }, { status: 404, statusText: 'Not Found' });
  });
});
