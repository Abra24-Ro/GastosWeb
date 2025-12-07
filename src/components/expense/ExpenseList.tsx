import { useMemo } from "react";
import { useBudget } from "../../hooks/useBudget";
import { EmptyExpenses } from "./EmptyExpenses";
import ExpenseItem from "./ExpenseItem";
import { motion, AnimatePresence } from "framer-motion";

export const ExpenseList = () => {
  const { state } = useBudget();

  const isEmpty = useMemo(() => state.expenses.length === 0, [state.expenses]);

  if (isEmpty) return <EmptyExpenses />;

  const filterdExpenses = state.currentCategory
    ? state.expenses.filter(
        (expense) => expense.category === state.currentCategory
      )
    : state.expenses;

  return (
    <div className="max-w-4xl mx-auto px-4 mt-10">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
          Lista de gastos
        </h2>

        <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full shadow-sm">
          {filterdExpenses.length}{" "}
          {filterdExpenses.length === 1 ? "registro" : "registros"}
        </span>
      </div>

      {/* LISTA */}

      <AnimatePresence mode="popLayout">
        <div className="space-y-1.5 sm:space-y-2">
          {filterdExpenses.map((expense) => (
            <motion.div
              key={expense.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.2,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="group"
            >
              <div
                className="rounded-xl sm:rounded-2xl bg-white border border-zinc-200/80 
                            hover:border-zinc-300 hover:shadow-sm 
                            transition-all duration-200 overflow-hidden"
              >
                <ExpenseItem expense={expense} />
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
};
