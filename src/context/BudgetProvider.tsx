import { useMemo, useReducer, type ReactNode } from "react";
import { BudgetContext } from "./BudgetContext";

import { budgetReducer, initialState } from "../reducers/budget.reducer";

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

 
  
    const totalExpenses = useMemo(() => {
      return state.expenses.reduce((acc, expense) => acc + expense.amount, 0);
    }, [state.expenses]);
  
    const remainingBudget = state.budget - totalExpenses;
  

  return (
    <BudgetContext.Provider value={{ state, dispatch, remainingBudget, totalExpenses }}>
      {children}
    </BudgetContext.Provider>
  );
};
