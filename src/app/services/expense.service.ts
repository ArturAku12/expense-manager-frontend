import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, Subject, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ConfigService } from './config.service';
import { NotificationService } from './error/notification.service';

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentageOfTotal: number;
  percentageOfBudget: number;
}

export interface MonthlySummary {
  totalExpense: number;
  budgetAmount: number;
  budgetPercentageUsed: number;
  month: string;
  categoryBreakdownDTOList: CategoryBreakdown[];
}

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private configService = inject(ConfigService);
  private notifier = inject(NotificationService);
  private get baseUrl(): string {
    return this.configService.apiUrl;
  }
  private expenseUpdated = new Subject<void>();
  expenseUpdated$ = this.expenseUpdated.asObservable();

  constructor(private http: HttpClient) {}

  getSummary(budget: number): Observable<MonthlySummary> {
    const params = new HttpParams().set('budget', budget.toString());

    return this.http.get<MonthlySummary>(`${this.baseUrl}/expense/summary`, { params });
  }

  notifyExpenseUpdate(): void {
    this.expenseUpdated.next();
  }

  addExpense(expense: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/expense`, expense);
  }

  updateExpense(id: string, expense: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/expense/${id}`, expense);
  }

  deleteExpense(id: string): Observable<any> {
    return this.http.delete<void>(`${this.baseUrl}/expense/${id}`).pipe(
      catchError((error: any) => {
        let errorMsg = 'An error occurred while deleting the expense.';
        if (error?.status === 404) {
          errorMsg = 'Expense not found.';
        } else if (error?.status === 0) {
          errorMsg = 'Network error. Please check your connection.';
        } else if (error?.error?.message) {
          errorMsg = error.error.message;
        }
        this.notifier.showError(errorMsg);
        return throwError(() => error);
      })
    );
  }
}
