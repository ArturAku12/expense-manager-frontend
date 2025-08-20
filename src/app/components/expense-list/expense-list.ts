import { Component, input, output, signal, inject } from '@angular/core';
import {
  Expense,
  PaginationInfo,
  CreateExpenseRequest,
  UpdateExpenseRequest,
} from '../../types/expense.types';
import { ExpenseEntry } from '../expense-entry/expense-entry';
import { ExpenseForm } from '../expense-form/expense-form';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseEntry, ExpenseForm],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  private categoryService = inject(CategoryService);

  expenseData = input<Expense[]>([]);
  paginationInfo = input<PaginationInfo | null>(null);
  loadError = input<boolean>(false);
  isLoading = input<boolean>(false);
  previousPage = output<void>();
  nextPage = output<void>();
  addExpense = output<CreateExpenseRequest>();
  updateExpense = output<UpdateExpenseRequest>();
  deleteExpense = output<number>();
  editExpense = output<Expense>();
  categoryFilterChange = output<string>();
  dateFilterChange = output<{ startDate: string; endDate: string }>();
  reload = output<void>();

  showModal = signal<boolean>(false);
  editingExpense = signal<Expense | null>(null);

  selectedCategory = signal<string>('');
  startDate = signal<string>('');
  endDate = signal<string>('');

  categories: string[] = [];

  constructor() {
    const allCategories = this.categoryService.getAllCategories();
    this.categories = Object.keys(allCategories);
  }

  onPreviousPage() {
    this.previousPage.emit();
  }

  onNextPage() {
    this.nextPage.emit();
  }

  openAddExpenseModal() {
    this.editingExpense.set(null);
    this.showModal.set(true);
  }

  closeAddExpenseModal() {
    this.showModal.set(false);
    this.editingExpense.set(null);
  }

  onExpenseSubmit(expense: CreateExpenseRequest | UpdateExpenseRequest) {
    if ('id' in expense) {
      this.updateExpense.emit(expense as UpdateExpenseRequest);
    } else {
      this.addExpense.emit(expense as CreateExpenseRequest);
    }
    this.closeAddExpenseModal();
  }

  onExpenseDelete(expenseId: number) {
    this.deleteExpense.emit(expenseId);
  }

  onExpenseEdit(expense: Expense) {
    this.editingExpense.set(expense);
    this.showModal.set(true);
  }

  onCategoryFilterChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const selectedCategory = target.value;
    this.selectedCategory.set(selectedCategory);
    this.categoryFilterChange.emit(selectedCategory);
  }

  onStartDateChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const startDate = target.value;
    this.startDate.set(startDate);
    this.emitDateFilterChange();
  }

  onEndDateChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const endDate = target.value;
    this.endDate.set(endDate);
    this.emitDateFilterChange();
  }

  clearFilters() {
    this.startDate.set('');
    this.endDate.set('');
    this.selectedCategory.set('');
  }

  onClearAllFilters() {
    this.clearFilters();
    this.categoryFilterChange.emit('');
    this.emitDateFilterChange();
  }

  onReload() {
    this.reload.emit();
  }

  private emitDateFilterChange() {
    this.dateFilterChange.emit({
      startDate: this.startDate(),
      endDate: this.endDate(),
    });
  }

  getCategoryEmoji(category: string): string {
    return this.categoryService.getCategoryEmoji(category);
  }

  formatCategoryName(category: string): string {
    return this.categoryService.formatCategoryName(category);
  }
}
