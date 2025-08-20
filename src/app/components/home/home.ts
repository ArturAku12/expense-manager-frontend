import { Component, ViewChild, inject, signal } from '@angular/core';
import { ExpenseList } from '../expense-list/expense-list';
import { Summary } from '../summary/summary';
import { SearchBar } from '../search-bar/search-bar';
import { ConnectionService } from '../../services/connection-service';
import { ExpenseService } from '../../services/expense.service';
import { NotificationService } from '../../services/error/notification.service';
import {
  Expense,
  PaginationInfo,
  CreateExpenseRequest,
  UpdateExpenseRequest,
} from '../../types/expense.types';
import { delay } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [ExpenseList, Summary, SearchBar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  connectionService = inject(ConnectionService);
  expenseService = inject(ExpenseService);
  notificationService = inject(NotificationService);

  @ViewChild(ExpenseList) expenseList?: ExpenseList;

  expenseData = signal<Expense[]>([]);
  paginationInfo = signal<PaginationInfo | null>(null);
  currentPage = signal<number>(0);
  pageSize = signal<number>(15);
  selectedCategory = signal<string>('');
  startDate = signal<string>('');
  endDate = signal<string>('');
  searchQuery = signal<string>('');
  isSearchMode = signal<boolean>(false);
  loadError = signal<boolean>(false);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.loadExpenses();
  }
  loadExpenses(page: number = this.currentPage(), afterLoad?: () => void) {
    const category = this.selectedCategory() || undefined;
    const startDate = this.startDate() || undefined;
    const endDate = this.endDate() || undefined;

    this.isLoading.set(true);

    this.connectionService
      .getData(page, this.pageSize(), category, startDate, endDate)
      .pipe(delay(1000))
      .subscribe({
        next: (response) => {
          this.expenseData.set(response.content);
          this.paginationInfo.set({
            pageNumber: response.number,
            pageSize: response.size,
            totalElements: response.totalElements,
            totalPages: response.totalPages,
            first: response.first,
            last: response.last,
          });

          this.currentPage.set(page);

          this.loadError.set(false);
          this.isLoading.set(false);

          if (afterLoad) {
            setTimeout(() => afterLoad(), 200);
          }
        },
        error: (error) => {
          this.notificationService.showError('Failed to load expenses: ' + error.message);
          this.loadError.set(true);
          this.isLoading.set(false);
        },
      });
  }

  onPreviousPage() {
    if (this.currentPage() > 0) {
      const targetPage = this.currentPage() - 1;
      if (this.isSearchMode()) {
        this.searchExpenses(targetPage);
      } else {
        this.loadExpenses(targetPage);
      }
    }
  }

  onNextPage() {
    const pagination = this.paginationInfo();
    if (pagination && !pagination.last) {
      const targetPage = this.currentPage() + 1;
      if (this.isSearchMode()) {
        this.searchExpenses(targetPage);
      } else {
        this.loadExpenses(targetPage);
      }
    }
  }

  onAddExpense(expenseRequest: CreateExpenseRequest) {
    this.connectionService.createExpense(expenseRequest).subscribe({
      next: () => {
        this.loadExpenses(0, () => this.expenseService.notifyExpenseUpdate());
      },
      error: (error) => {
        this.notificationService.showError('Failed to create expense: ' + error.message);
      },
    });
  }

  onDeleteExpense(expenseId: number) {
    this.connectionService.deleteExpense(expenseId).subscribe({
      next: () => {
        this.loadExpenses(this.currentPage(), () => this.expenseService.notifyExpenseUpdate());
      },
      error: (error) => {
        this.notificationService.showError('Failed to delete expense: ' + error.message);
      },
    });
  }

  onUpdateExpense(expenseRequest: UpdateExpenseRequest) {
    this.connectionService.updateExpense(expenseRequest).subscribe({
      next: () => {
        this.loadExpenses(this.currentPage(), () => this.expenseService.notifyExpenseUpdate());
      },
      error: (error) => {
        this.notificationService.showError('Failed to update expense: ' + error.message);
      },
    });
  }

  onCategoryFilterChange(category: string) {
    this.selectedCategory.set(category);
    this.loadExpenses(0);
  }

  onDateFilterChange(dateFilter: { startDate: string; endDate: string }) {
    this.startDate.set(dateFilter.startDate);
    this.endDate.set(dateFilter.endDate);
    this.loadExpenses(0);
  }

  onSearch(query: string) {
    this.selectedCategory.set('');
    this.startDate.set('');
    this.endDate.set('');
    this.expenseList?.clearFilters();
    this.searchQuery.set(query);
    this.isSearchMode.set(true);
    this.searchExpenses(0);
  }

  onClearSearch() {
    this.searchQuery.set('');
    this.isSearchMode.set(false);
    this.loadExpenses(0);
  }

  searchExpenses(page: number = this.currentPage(), afterLoad?: () => void) {
    const query = this.searchQuery();
    if (!query.trim()) {
      this.onClearSearch();
      return;
    }

    this.isLoading.set(true);

    this.connectionService
      .searchExpenseByDescription(query, page, this.pageSize())
      .pipe(delay(1000))
      .subscribe({
        next: (response) => {
          this.expenseData.set(response.content);
          this.paginationInfo.set({
            pageNumber: response.number,
            pageSize: response.size,
            totalElements: response.totalElements,
            totalPages: response.totalPages,
            first: response.first,
            last: response.last,
          });

          this.currentPage.set(page);

          this.loadError.set(false);
          this.isLoading.set(false);

          if (afterLoad) {
            setTimeout(() => afterLoad(), 200);
          }
        },
        error: (error) => {
          this.notificationService.showError('Failed to search expenses: ' + error.message);
          this.loadError.set(true);
          this.isLoading.set(false);
        },
      });
  }

  onReload() {
    if (this.isSearchMode()) {
      this.searchExpenses(this.currentPage());
    } else {
      this.loadExpenses(this.currentPage());
    }
  }
}
