import { useMemo } from "react";
import type { Expense } from "../../types";
import { getCurrentDate } from "../../utils/currentDat";
import { categories } from "../../data/categories.data";
import {
  SwipeableList,
  LeadingActions,
  SwipeAction,
  TrailingActions,
  SwipeableListItem,
} from "react-swipeable-list";

import "react-swipeable-list/dist/styles.css";
import { useBudget } from "../../hooks/useBudget";

interface Props {
  expense: Expense;
}

const ExpenseItem = ({ expense }: Props) => {
  const { dispatch } = useBudget();

  const categoryInfo = useMemo(
    () => categories.find((c) => c.id === expense.category),
    [expense]
  );

  const capitalize = (t = "") =>
    t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();

  const leadingActions = () => (
    <LeadingActions>
      <SwipeAction
        onClick={() =>
          dispatch({ type: "get-expense-by-id", payload: { id: expense.id } })
        }
      >
        Editar
      </SwipeAction>
    </LeadingActions>
  );

  const trailingActions = () => (
    <TrailingActions>
      <SwipeAction
        destructive
        onClick={() =>
          dispatch({ type: "remove-expense", payload: { id: expense.id } })
        }
      >
        Eliminar
      </SwipeAction>
    </TrailingActions>
  );

  return (
    <SwipeableList>
      <SwipeableListItem
        maxSwipe={28}
        leadingActions={leadingActions()}
        trailingActions={trailingActions()}
      >
        <div
          className="
            group
            flex items-center justify-between gap-5
            px-6 py-5
            bg-white/70 backdrop-blur-xl
            rounded-3xl
            border border-zinc-100/70
            shadow-[0_4px_20px_rgba(0,0,0,0.06)]
            hover:shadow-[0_6px_26px_rgba(0,0,0,0.08)]
            transition-all duration-300 ease-[cubic-bezier(.25,.8,.25,1)]
            active:scale-[0.985]
          "
        >
          <div className="flex items-start gap-4">
            <div
              className="
                w-12 h-12 rounded-2xl bg-zinc-50 
                flex items-center justify-center
                shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]
                group-hover:shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)]
                transition-all duration-300
              "
            >
              <img
                src={`/icono_${categoryInfo?.icon}.svg`}
                alt={categoryInfo?.name}
                className="
                  w-7 h-7 opacity-90 
                  transition-transform duration-300 
                  group-hover:scale-110
                "
              />
            </div>

            <div className="flex flex-col">
              <p className="text-[16px] font-semibold text-zinc-900 tracking-tight">
                {capitalize(expense.expenseName)}
              </p>

              <p className="text-[13px] text-zinc-500 mt-0.5">
                {capitalize(categoryInfo?.name || "")}
              </p>

              <p className="text-[11px] text-zinc-400 mt-1 tracking-wide">
                {getCurrentDate(expense.date.toString())}
              </p>
            </div>
          </div>

          <p
            className="
              text-[20px] font-semibold text-emerald-600 
              tracking-tight
              drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]
              group-hover:translate-x-0.5
              transition-transform duration-300
            "
          >
            S/ {expense.amount.toFixed(2)}
          </p>
        </div>
      </SwipeableListItem>
    </SwipeableList>
  );
};

export default ExpenseItem;
