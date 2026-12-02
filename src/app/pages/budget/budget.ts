
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BudgetPlan } from '../../budget-plan';
import { Expense } from '../../expense';
import { ExpenseCategory } from '../../expense-category';

@Component({
  selector: 'app-budget',
  imports: [FormsModule, CommonModule],
  templateUrl: './budget.html',
  styleUrl: './budget.css',
})

export class Budget implements OnInit {

  title = "My Budget";
  destination: string = '';
  mybudget: BudgetPlan = {
    budgetID: 1,
    travelID: 1,
    totalBudget: 0
  };

  public expenses: Expense[] = [];

  public expenseCategories: ExpenseCategory[] = [
    { categoryID: 1, categoryName: 'Transportation' },
    { categoryID: 2, categoryName: 'Accommodations' },
    { categoryID: 3, categoryName: 'Food' },
    { categoryID: 4, categoryName: 'Entertainment' },
    { categoryID: 5, categoryName: 'Miscellaneous' }
  ];

  nextExpenseID: number = 1;

  totalEstimated: number = 0;
  totalActual: number = 0;
  remainingBudget: number = 0;
  projectedRemaining: number = 0;

  ngOnInit(): void {
  this.loadBudget();
}

saveBudget(): void {
  localStorage.setItem('mapleTravelBudget', JSON.stringify(this.mybudget));
  localStorage.setItem('mapleTravelExpenses', JSON.stringify(this.expenses));
  localStorage.setItem('mapleTravelDestination', this.destination);
  localStorage.setItem('mapleTravelNextExpenseID', this.nextExpenseID.toString());
}

loadBudget(): void {
  const savedBudget = localStorage.getItem('mapleTravelBudget');
  const savedExpenses = localStorage.getItem('mapleTravelExpenses');
  const savedDestination = localStorage.getItem('mapleTravelDestination');
  const savedNextExpenseID = localStorage.getItem('mapleTravelNextExpenseID');

  if (savedBudget) {
    this.mybudget = JSON.parse(savedBudget);
  }
  if (savedExpenses) {
    this.expenses = JSON.parse(savedExpenses);
  }
  if (savedDestination) {
    this.destination = savedDestination;
  }
  if (savedNextExpenseID) {
    this.nextExpenseID = Number(savedNextExpenseID);
  }

  this.calculateTotals();
}

  addExpense(categoryID: number): void {

    const expense: Expense = {
      expenseID: this.nextExpenseID,
      budgetID: this.mybudget.budgetID ?? 0,
      categoryID: categoryID,
      expenseType: '',
      estimatedCost: null,
      actualCost: null
    };

    this.expenses.push(expense);
    this.nextExpenseID++;
    this.calculateTotals();
  }

  getExpenses(categoryID: number): Expense[] {

    return this.expenses.filter(
      expense => expense.categoryID === categoryID
    );
  }

  deleteExpense(expenseID: number): void {

    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) {
      return;
    }

    this.expenses = this.expenses.filter(
      expense => expense.expenseID !== expenseID
    );

    this.calculateTotals();
  }

  calculateTotals(): void {

    this.totalEstimated = 0;
    this.totalActual = 0;

    for (let expense of this.expenses) {

      this.totalEstimated += expense.estimatedCost ?? 0;
      this.totalActual += expense.actualCost ?? 0;
    }

    this.remainingBudget =
      (this.mybudget.totalBudget ?? 0) - this.totalActual;
    this.projectedRemaining =
      (this.mybudget.totalBudget ?? 0) - this.totalEstimated;
    
    this.saveBudget();
  }

  getEstimatedSubtotal(categoryID: number): number {

    let subtotal = 0;

    for (let expense of this.expenses) {
      if (expense.categoryID === categoryID) {
        subtotal += expense.estimatedCost ?? 0;
      }
    }

    return subtotal;
  }

  getActualSubtotal(categoryID: number): number {

    let subtotal = 0;

    for (let expense of this.expenses) {
      if (expense.categoryID === categoryID) {
        subtotal += expense.actualCost ?? 0;
      }
    }
    return subtotal;
  }

}
