import { createContext } from "react";
import type { Dispatch } from "react";

import type { BudgetActions, BudgetState } from "../reducers/budget.reducer";

export type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  remainingBudget: number;
  totalExpenses: number;
};

export const BudgetContext = createContext<BudgetContextProps>(null!);
