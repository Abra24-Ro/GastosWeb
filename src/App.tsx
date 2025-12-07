import { Header } from "./layouts/header/Header";
import { BudgetForm } from "./components/form/BudgetForm";
import { Toaster } from "sonner";
import { useEffect, useMemo } from "react";
import { useBudget } from "./hooks/useBudget";
import { BudgetTracker } from "./components/budget/BudgetTracker";
import { ExpenseModal } from "./components/modal/ExpenseModal";
import { ExpenseList } from "./components/expense/ExpenseList";
import { FilterByCategory } from "./components/filter/FilterByCategory";

function App() {
  const { state } = useBudget();
  const isValid = useMemo(() => state.budget > 0, [state.budget]);

  useEffect(() => {
    localStorage.setItem("budget", state.budget.toString());
    localStorage.setItem("expenses", JSON.stringify(state.expenses));
  }, [state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-50 flex flex-col">
      {/* HEADER */}
      <Header />

      {/* MAIN */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isValid && (
          <section className="max-w-lg mx-auto mt-16">
            <BudgetForm />
          </section>
        )}

        {isValid && (
          <section className="space-y-10">
            {/* TRACKER */}
            <BudgetTracker />

            {/* FILTRO + LISTA */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* FILTRO */}

              <FilterByCategory />

              {/* LISTA */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-sm border border-zinc-200 p-6">
                  <ExpenseList />
                </div>
              </div>
            </div>

            {/* MODAL */}
            <ExpenseModal />
          </section>
        )}
      </main>

      <Toaster richColors position="top-right" />
    </div>
  );
}

export default App;
