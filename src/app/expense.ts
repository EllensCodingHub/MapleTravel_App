
export interface Expense {
  expenseID?: number;
  budgetID: number;
  categoryID: number;
  expenseType: string;
  estimatedCost: number | null;
  actualCost: number | null;
}