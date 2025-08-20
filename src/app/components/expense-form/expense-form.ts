import { Component, output, inject, input, effect } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CreateExpenseRequest, UpdateExpenseRequest, Expense } from '../../types/expense.types';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-expense-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm {
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);

  editingExpense = input<Expense | null>(null);
  submitExpense = output<CreateExpenseRequest | UpdateExpenseRequest>();
  closeModal = output<void>();

  expenseForm: FormGroup;
  categories: string[] = [];

  constructor() {
    this.expenseForm = this.fb.group({
      description: ['', [Validators.required, Validators.maxLength(500)]],
      amount: ['', [Validators.required, Validators.min(0.01), Validators.max(999999.99)]],
      date: ['', Validators.required],
      category: ['', Validators.required],
      tags: [''],
    });

    const allCategories = this.categoryService.getAllCategories();
    this.categories = Object.keys(allCategories);

    effect(() => {
      const expense = this.editingExpense();
      if (expense) {
        this.expenseForm.patchValue({
          description: expense.description,
          amount: expense.amount,
          date: expense.date || new Date().toISOString().split('T')[0],
          category: expense.category,
          tags: expense.tags ? expense.tags.join(', ') : '',
        });
      } else {
        this.expenseForm.reset();
        const today = new Date().toISOString().split('T')[0];
        this.expenseForm.patchValue({ date: today });
      }
    });
  }

  isEditing(): boolean {
    return this.editingExpense() !== null;
  }

  onSubmit() {
    if (this.expenseForm.valid) {
      const formValue = this.expenseForm.value;

      const rawTags: string | undefined = formValue.tags?.trim();
      const tagsArray = rawTags
        ? rawTags
            .split(',')
            .map(tag => tag.trim().replace(/\s+/g, '_'))
            .filter(tag => tag.length > 0 && tag.length <= 30)
            .slice(0, 10)
        : undefined;

      const expenseData = {
        description: formValue.description,
        amount: parseFloat(formValue.amount),
        date: formValue.date,
        category: formValue.category,
        tags: tagsArray,
      };

      if (this.isEditing()) {
        const updateRequest = {
          ...expenseData,
          id: this.editingExpense()!.id,
        };
        this.submitExpense.emit(updateRequest);
      } else {
        const createRequest = expenseData;
        this.submitExpense.emit(createRequest);
      }

      this.onClose();
    }
  }

  onClose() {
    this.expenseForm.reset();
    const today = new Date().toISOString().split('T')[0];
    this.expenseForm.patchValue({ date: today });
    this.closeModal.emit();
  }

  getCategoryEmoji(category: string): string {
    return this.categoryService.getCategoryEmoji(category);
  }

  formatCategoryName(category: string): string {
    return this.categoryService.formatCategoryName(category);
  }
}
