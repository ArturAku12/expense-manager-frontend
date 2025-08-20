import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Expense } from '../../types/expense.types';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-expense-entry',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './expense-entry.html',
  styleUrls: ['./expense-entry.css'],
})
export class ExpenseEntry {
  expense = input.required<Expense>();

  deleteExpense = output<number>();

  editExpense = output<Expense>();

  constructor(private categoryService: CategoryService) {}

  getCategoryEmoji(category: string): string {
    return this.categoryService.getCategoryEmoji(category);
  }

  getCategoryColor(category: string): string {
    return this.categoryService.getCategoryColor(category);
  }

  getCategoryColorWithOpacity(category: string): string {
    const color = this.categoryService.getCategoryColor(category);
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, 0.15)`;
  }

  formatCategoryName(category: string): string {
    return this.categoryService.formatCategoryName(category);
  }

  formatDate(dateString: string | null): string {
    if (!dateString) return '';

    const date = new Date(dateString);
    const now = new Date();
    const currentYear = now.getFullYear();
    const expenseYear = date.getFullYear();

    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');

    if (expenseYear === currentYear) {
      return `${day}.${month}`;
    } else {
      const year = expenseYear.toString().slice(-2);
      return `${day}.${month}.${year}`;
    }
  }

  onDeleteExpense() {
    this.deleteExpense.emit(this.expense().id);
  }

  onEditExpense() {
    this.editExpense.emit(this.expense());
  }
}
