import { TestBed } from '@angular/core/testing';

import { CategoryService } from './category.service';

describe('CategoryService', () => {
  let service: CategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CategoryService);
  });

  it('should return emoji for known category', () => {
    expect(service.getCategoryEmoji('food')).toBe('🍽️');
  });

  it('should return default emoji for unknown category', () => {
    expect(service.getCategoryEmoji('unknown')).toBe('📋');
  });

  it('should format category names correctly', () => {
    expect(service.formatCategoryName('tRaNsPoRt')).toBe('Transport');
  });

  it('should return default color for unknown category', () => {
    expect(service.getCategoryColor('something')).toBe('#64748b');
  });
});
