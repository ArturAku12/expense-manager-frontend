import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseEntry } from './expense-entry';

describe('ExpenseEntry', () => {
  let component: ExpenseEntry;
  let fixture: ComponentFixture<ExpenseEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseEntry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseEntry);
    component = fixture.componentInstance;
    const mockExpense = {
      id: 1,
      description: 'Lunch',
      amount: 12.5,
      date: '2024-01-01',
      category: 'food',
      tags: ['meal']
    };
    fixture.componentRef.setInput('expense', mockExpense);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
