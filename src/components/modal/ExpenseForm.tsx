import { useEffect, useState } from "react";
import { categories } from "../../data/categories.data";
import DatePicker from "react-date-picker";
import "react-calendar/dist/Calendar.css";
import "react-date-picker/dist/DatePicker.css";
import { toast } from "sonner";
import { useBudget } from "../../hooks/useBudget";
import { sleep } from "../../utils/sleep";
import { LoadingSpinner } from "../spinner/LodingSpinner";
import { currentFormatter } from "../../utils/currentFormatter";
import type { DrafExpense, Value } from "../../types";

export const ExpenseForm = () => {
  const [expense, setExpense] = useState<DrafExpense>({
    expenseName: "",
    amount: 0,
    category: "",
    date: new Date(),
  });

  const [loading, setLoading] = useState(false);
  const [previousAmount, setPreviousAmount] = useState(0);

  const { dispatch, state, remainingBudget } = useBudget();

  useEffect(() => {
    if (!state.editingId) return;

    const found = state.expenses.find((e) => e.id === state.editingId);
    if (!found) return;

    queueMicrotask(() => {
      setExpense({
        ...found,
        date: new Date(found.date),
      });

      // ✔ Guardar monto previo REAL
      setPreviousAmount(found.amount);
    });
  }, [state.editingId, state.expenses]);

  const handleChangeExpense = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setExpense({
      ...expense,
      [name]: name === "amount" ? Number(value) : value,
    });
  };

  const handleChangeDate = (value: Value) => {
    setExpense({ ...expense, date: value as Date });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // ✔ Validación correcta
    if (
      !expense.expenseName.trim() ||
      expense.amount <= 0 ||
      !expense.category
    ) {
      toast.error("Por favor, completa todos los campos.", {
        position: "top-center",
      });
      return;
    }

    // ✔ Controlar límite real del presupuesto
    if (expense.amount > remainingBudget + previousAmount) {
      toast.error("No puedes gastar más de lo que tienes.", {
        position: "top-center",
      });
      return;
    }

    setLoading(true);
    await sleep(1500);

    try {
      if (state.editingId) {
        dispatch({
          type: "update-expense",
          payload: {
            expense: {
              id: state.editingId,
              ...expense,
            },
          },
        });

        toast.success("Gasto editado exitosamente.", {
          position: "top-center",
        });
      } else {
        dispatch({
          type: "add-expense",
          payload: { expense },
        });

        toast.success("Gasto agregado exitosamente.", {
          position: "top-center",
        });

        setExpense({
          expenseName: "",
          amount: 0,
          category: "",
          date: new Date(),
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // ✔ Nuevo porcentaje real
  const percentageRemaining = (remainingBudget / state.budget) * 100;

  const colorClasses =
    percentageRemaining > 75
      ? "bg-emerald-100 text-emerald-700"
      : percentageRemaining > 30
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <form id="expense-form" className="space-y-8" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold text-zinc-800 pb-3 flex items-center justify-between border-b border-zinc-200">
        <span>{state.editingId ? "Editar gasto" : "Agregar gasto"}</span>

        <span
          className={`text-sm font-medium px-3 py-1 rounded-full ${colorClasses}`}
        >
          {currentFormatter(remainingBudget)}
        </span>
      </h2>

      <div className="space-y-1.5">
        <label
          htmlFor="expenseName"
          className="text-xs font-semibold text-zinc-600 uppercase tracking-wide"
        >
          Nombre del gasto
        </label>

        <input
          type="text"
          id="expenseName"
          name="expenseName"
          value={expense.expenseName}
          onChange={handleChangeExpense}
          placeholder="Ej: Almuerzo, pasaje, compra..."
          className="w-full bg-white border border-zinc-300 rounded-lg px-4 py-3
                     focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                     placeholder:text-zinc-400 text-zinc-900 transition-all outline-none"
        />
      </div>

      {/* Monto */}
      <div className="space-y-1.5">
        <label
          htmlFor="amount"
          className="text-xs font-semibold text-zinc-600 uppercase tracking-wide"
        >
          Cantidad
        </label>

        <input
          type="number"
          id="amount"
          name="amount"
          value={expense.amount}
          min="0"
          step="0.01"
          onChange={handleChangeExpense}
          placeholder="0.00"
          className="w-full bg-white border border-zinc-300 rounded-lg px-4 py-3
                     focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                     placeholder:text-zinc-400 text-zinc-900 transition-all outline-none"
        />
      </div>

      {/* Categoría */}
      <div className="space-y-1.5">
        <label
          htmlFor="category"
          className="text-xs font-semibold text-zinc-600 uppercase tracking-wide"
        >
          Categoría
        </label>

        <select
          id="category"
          name="category"
          value={expense.category}
          onChange={handleChangeExpense}
          className="w-full bg-white border border-zinc-300 rounded-lg px-4 py-3
                     focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20
                     text-zinc-900 cursor-pointer outline-none transition-all"
        >
          <option value="">Selecciona una categoría</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Fecha */}
      <div className="space-y-1.5">
        <label
          htmlFor="date"
          className="text-xs font-semibold text-zinc-600 uppercase tracking-wide"
        >
          Fecha
        </label>

        <div
          className="relative w-full border border-zinc-300 rounded-lg px-4 py-3 bg-white
                     focus-within:border-emerald-500 focus-within:ring-2
                     focus-within:ring-emerald-500/20 transition-all duration-200"
        >
          {/* Ícono */}
          <svg
            className="w-5 h-5 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10m-12 8h14a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>

          <DatePicker
            id="date"
            name="date"
            value={expense.date}
            onChange={handleChangeDate}
            clearIcon={null}
            calendarIcon={null}
            format="dd/MM/yyyy"
            className="w-full border-0 text-base text-zinc-900 outline-none
                      [&_.react-date-picker__wrapper]:border-none 
                      [&_.react-date-picker__wrapper]:shadow-none
                      [&_.react-date-picker__inputGroup]:w-full
                      [&_.react-date-picker__inputGroup__input]:placeholder:text-zinc-400"
          />
        </div>
      </div>

      {/* Botón */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full mt-2 bg-emerald-600 hover:bg-emerald-700 
                    active:scale-[0.98] text-white font-semibold rounded-2xl 
                    py-3.5 shadow-md flex items-center justify-center gap-2 transition
                    ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
      >
        {loading ? (
          <LoadingSpinner />
        ) : state.editingId ? (
          "Editar Gasto"
        ) : (
          "Agregar Gasto"
        )}
      </button>
    </form>
  );
};
