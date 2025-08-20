import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  Expense,
  ExpenseResponse,
  CreateExpenseRequest,
  UpdateExpenseRequest,
} from '../types/expense.types';
import { Observable, throwError } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root',
})
export class ConnectionService {
  private http = inject(HttpClient);
  private configService = inject(ConfigService);

  private get apiUrl(): string {
    return this.configService.apiUrl;
  }

  getData(
    page: number = 0,
    size: number = 10,
    category?: string,
    startDate?: string,
    endDate?: string
  ): Observable<ExpenseResponse> {
    if (Math.random() < 0.2) {
      return throwError(() => new Error('Random error occurred while fetching expenses.'));
    }
    const url = new URL(`${this.apiUrl}/expenses`);
    url.searchParams.set('page', page.toString());
    url.searchParams.set('size', size.toString());

    if (category && category.trim()) {
      url.searchParams.set('category', category);
    }

    if (startDate && startDate.trim()) {
      url.searchParams.set('startDate', startDate);
    }

    if (endDate && endDate.trim()) {
      url.searchParams.set('endDate', endDate);
    }

    return this.http.get<ExpenseResponse>(url.toString());
  }

  createExpense(expense: CreateExpenseRequest): Observable<Expense> {
    return this.http.post<Expense>(`${this.apiUrl}/expense`, expense);
  }

  updateExpense(expense: UpdateExpenseRequest): Observable<Expense> {
    return this.http.put<Expense>(`${this.apiUrl}/expense/${expense.id}`, expense);
  }

  deleteExpense(expenseId: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/expense/${expenseId}`, { responseType: 'text' });
  }

  searchExpenseByDescription(
    description: string,
    page: number = 0,
    size: number = 10
  ): Observable<ExpenseResponse> {
    const url = new URL(`${this.apiUrl}/expense/search`);
    url.searchParams.set('description', description);
    url.searchParams.set('page', page.toString());
    url.searchParams.set('size', size.toString());
    return this.http.get<ExpenseResponse>(url.toString());
  }
}
