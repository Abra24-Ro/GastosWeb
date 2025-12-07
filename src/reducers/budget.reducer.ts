import type { Category } from "../interfaces/category.interface";
import type { DrafExpense, Expense } from "../types";
import { v4 as uuid } from "uuid";

export type BudgetActions =
  | {
      type: "add-budget";
      payload: { budget: number };
    }
  | {
      type: "show-modal";
    }
  | {
      type: "hide-modal";
    }
  | {
      type: "add-expense";
      payload: { expense: DrafExpense };
    }
  | {
      type: "remove-expense";
      payload: { id: Expense["id"] };
    }
  | {
      type: "get-expense-by-id";
      payload: { id: Expense["id"] };
    }
  | {
      type: "update-expense";
      payload: { expense: Expense };
    }
  | {
      type: "reset";
    }
  | {
    type:"add-filter-category"
    payload:{id:Category["id"]}
  }

export type BudgetState = {
  budget: number;
  showModal: boolean;
  expenses: Expense[];
  editingId: Expense["id"] | null;
  currentCategory: Category["id"] | null;
};

const initialBugget = (): number => {
  const localStoreageBudget = localStorage.getItem("budget");
  return localStoreageBudget ? Number(localStoreageBudget) : 0;
};

const localStorageExpenses = (): Expense[] => {
  const localStorageExpenses = localStorage.getItem("expenses");
  return localStorageExpenses ? JSON.parse(localStorageExpenses) : [];
};

export const initialState: BudgetState = {
  budget: initialBugget(),
  showModal: false,
  expenses: localStorageExpenses(),
  editingId: null,
  currentCategory: null,
};

const createExpense = (expense: DrafExpense): Expense => {
  return {
    ...expense,
    id: uuid(),
  };
};

export const budgetReducer = (state: BudgetState, action: BudgetActions) => {
  if (action.type === "add-budget") {
    return {
      ...state,
      budget: action.payload.budget,
    };
  }

  if (action.type === "show-modal") {
    return {
      ...state,
      showModal: true,
    };
  }

  if (action.type === "hide-modal") {
    return {
      ...state,
      showModal: false,
    };
  }

  if (action.type === "add-expense") {
    const expense = createExpense(action.payload.expense);

    return {
      ...state,
      expenses: [...state.expenses, expense],
      showModal: false,
    };
  }

  if (action.type === "remove-expense") {
    return {
      ...state,
      expenses: state.expenses.filter(
        (expense) => expense.id !== action.payload.id
      ),
    };
  }

  if (action.type === "get-expense-by-id") {
    return {
      ...state,
      editingId: action.payload.id,
      showModal: true,
    };
  }

  if (action.type === "update-expense") {
    return {
      ...state,
      expenses: state.expenses.map((expense) =>
        expense.id === action.payload.expense.id
          ? action.payload.expense
          : expense
      ),
      showModal: false,
      editingId: null,
    };
  }

  if (action.type === "reset") {
    return {
      ...state,
      budget: 0,
      expenses: [],
      editingId: null,
    };
  }

  if(action.type === "add-filter-category"){
    return {
      ...state,
      currentCategory: action.payload.id
    }
  }

  return state;
};
