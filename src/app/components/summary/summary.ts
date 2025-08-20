import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, delay } from 'rxjs';
import { CategoryService } from '../../services/category.service';
import { ExpenseService, MonthlySummary, CategoryBreakdown } from '../../services/expense.service';
import { ConfigService } from '../../services/config.service';
import { NotificationService } from '../../services/error/notification.service';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary implements OnInit, OnDestroy {
  summary: MonthlySummary | null = null;
  isLoading = true;

  categoryService = new CategoryService();
  activeTooltip: string | null = null;
  tooltipPosition = { x: 0, y: 0 };
  isEditingBudget = false;
  editBudgetValue = '';

  private expenseUpdateSubscription?: Subscription;
  private configService = inject(ConfigService);
  private notificationService = inject(NotificationService);

  private get defaultBudget(): number {
    return this.configService.defaultBudget;
  }

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.loadSummary();
    this.expenseUpdateSubscription = this.expenseService.expenseUpdated$.subscribe(() => {
      this.loadSummary();
    });
  }

  private loadSummary(): void {
    this.isLoading = true;
    this.summary = null;

    this.expenseService
      .getSummary(this.defaultBudget)
      .pipe(delay(1000))
      .subscribe({
      next: (data) => {
        this.summary = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.notificationService.showError('Failed to load expense summary. Please try again.');
        this.isLoading = false;
      },
    });
  }

  getUsedWidth(): string {
    if (!this.summary) return '0%';
    const used = Math.max(0, Math.min(100, this.summary.budgetPercentageUsed || 0));
    return used + '%';
  }

  hasExpenses(): boolean {
    if (!this.summary) return false;
    return this.summary.totalExpense > 0;
  }

  getCategoriesWithExpenses(): CategoryBreakdown[] {
    if (!this.summary) return [];
    return this.summary.categoryBreakdownDTOList.filter((cat) => cat.amount > 0);
  }

  getSegmentWidth(category: CategoryBreakdown): number {
    if (!this.summary || this.summary.budgetPercentageUsed === 0) return 0;
    return (category.percentageOfBudget / this.summary.budgetPercentageUsed) * 100;
  }

  getCategoryColor(category: string): string {
    return this.categoryService.getCategoryColor(category);
  }

  formatCategoryName(category: string): string {
    return this.categoryService.formatCategoryName(category);
  }

  getCategoryEmoji(category: string): string {
    return this.categoryService.getCategoryEmoji(category);
  }

  deleteExpense = (id: string): void => {
    this.expenseService.deleteExpense(id).subscribe({
      next: () => {
        this.loadSummary();
      },
      error: (error: any) => {
        this.notificationService.showError(
          error.message || 'Failed to delete expense. Please try again.'
        );
      },
    });
  };

  onSegmentHover(event: MouseEvent, category: CategoryBreakdown): void {
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    this.tooltipPosition = {
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    };
    this.activeTooltip = category.category;
  }

  onSegmentLeave(): void {
    this.activeTooltip = null;
  }

  getActiveCategory(): CategoryBreakdown | null {
    if (!this.activeTooltip || !this.summary) return null;
    return (
      this.summary.categoryBreakdownDTOList.find((cat) => cat.category === this.activeTooltip) ||
      null
    );
  }

  trackByCategory(index: number, category: CategoryBreakdown): string {
    return category.category;
  }

  getFormattedMonth(): string {
    if (!this.summary?.month) return '';

    const monthStr = this.summary.month;
    let date: Date;
    if (/^\d{2}\.\d{4}$/.test(monthStr)) {
      return monthStr;
    }
    if (/^[A-Za-z]+ \d{4}$/.test(monthStr)) {
      date = new Date(monthStr + ' 1');
    }
    else if (/^\d{4}-\d{2}$/.test(monthStr)) {
      date = new Date(monthStr + '-01');
    }
    else if (/^\d{4}$/.test(monthStr)) {
      date = new Date(monthStr + '-01-01');
    }
    else {
      date = new Date(monthStr);
    }
    if (!isNaN(date.getTime())) {
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${month}.${year}`;
    }
    return monthStr;
  }

  toggleBudgetEdit(): void {
    if (!this.isEditingBudget) {
      this.isEditingBudget = true;
      this.editBudgetValue =
        this.summary?.budgetAmount?.toString() || this.defaultBudget.toString();
      setTimeout(() => {
        const input = document.querySelector('.budget-edit-input') as HTMLInputElement;
        if (input) {
          input.focus();
          input.select();
        }
      }, 0);
    } else {
      this.cancelBudgetEdit();
    }
  }

  cancelBudgetEdit(): void {
    this.isEditingBudget = false;
    this.editBudgetValue = '';
  }

  onBudgetInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.editBudgetValue = target.value;
  }

  isValidBudget(): boolean {
    const value = parseFloat(this.editBudgetValue);
    return !isNaN(value) && value > 0;
  }

  saveBudget(): void {
    if (!this.isValidBudget()) return;

    const newBudget = parseFloat(this.editBudgetValue);
    this.loadSummaryWithBudget(newBudget);
    this.cancelBudgetEdit();
  }

  private loadSummaryWithBudget(budgetAmount: number): void {
    this.isLoading = true;
    this.summary = null;

    this.expenseService
      .getSummary(budgetAmount)
      .pipe(delay(1000))
      .subscribe({
      next: (data) => {
        this.summary = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.notificationService.showError('Failed to load expense summary. Please try again.');
        this.isLoading = false;
      },
    });
  }

  ngOnDestroy(): void {
    this.activeTooltip = null;
    if (this.expenseUpdateSubscription) {
      this.expenseUpdateSubscription.unsubscribe();
    }
  }
}
