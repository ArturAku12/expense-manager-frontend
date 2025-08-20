import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private categoryEmojis: Record<string, string> = {
    FOOD: '🍽️',
    TRANSPORT: '🚗',
    EDUCATION: '📚',
    ENTERTAINMENT: '🎬',
    UTILITIES: '💡',
    SHOPPING: '🛍️',
    HEALTHCARE: '🏥',
    TRAVEL: '✈️',
    SPORTS: '⚽',
    WORK: '💼',
    OTHER: '📋',
  };
  private categoryColors: Record<string, string> = {
    FOOD: '#ef4444',
    TRANSPORT: '#3b82f6',
    EDUCATION: '#8b5cf6',
    ENTERTAINMENT: '#f59e0b',
    UTILITIES: '#10b981',
    SHOPPING: '#ec4899',
    HEALTHCARE: '#06b6d4',
    TRAVEL: '#84cc16',
    SPORTS: '#f97316',
    WORK: '#6b7280',
    OTHER: '#64748b',
  };

  getCategoryEmoji(category: string): string {
    return this.categoryEmojis[category.toUpperCase()] || '📋';
  }

  getCategoryColor(category: string): string {
    return this.categoryColors[category.toUpperCase()] || this.categoryColors['OTHER'];
  }

  formatCategoryName(category: string): string {
    return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
  }

  getAllCategories(): Record<string, string> {
    return { ...this.categoryEmojis };
  }
}
