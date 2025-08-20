export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string | null;
  category: string;
  tags?: string[];
}

export interface CreateExpenseRequest {
  description: string;
  amount: number;
  date: string;
  category: string;
  tags?: string[];
}

export interface UpdateExpenseRequest extends CreateExpenseRequest {
  id: number;
}

export interface PaginationInfo {
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface ExpenseResponse {
  content: Expense[];
  pageable: {
    pageNumber: number;
    pageSize: number;
  };
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  size: number;
  number: number;
}
