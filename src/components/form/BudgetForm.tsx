import { useMemo, useState } from "react";
import { useBudget } from "../../hooks/useBudget";

export const BudgetForm = () => {
  const [budget, setBudget] = useState(0);
  const { dispatch } = useBudget();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBudget(Number(e.target.value));
  };

  const isValid = useMemo(() => budget > 0, [budget]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "add-budget", payload: { budget } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider">
            Configuración inicial
          </h2>
          <p className="mt-1 text-zinc-600 text-sm">
            Define tu presupuesto mensual para comenzar
          </p>
        </div>

        <div className="bg-white border border-zinc-200 rounded-lg shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row">
            <div className="flex-1 p-8 lg:p-10">
              <label
                htmlFor="budget"
                className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3"
              >
                Presupuesto
              </label>
              <input
                id="budget"
                type="number"
                min="0"
                placeholder="0.00"
                name="budget"
                value={budget}
                onChange={handleChange}
                className="w-full bg-transparent border-b-2 border-zinc-200 
                       focus:border-emerald-500 text-zinc-900 text-2xl font-light
                       pb-3 outline-none transition-colors duration-200
                       placeholder:text-zinc-300"
              />
            </div>

            <div className="lg:w-auto lg:flex lg:items-stretch border-t lg:border-t-0 lg:border-l border-zinc-200">
              <button
                type="submit"
                disabled={!isValid}
                className={`w-full lg:w-auto px-12 py-6 lg:py-0 text-sm font-medium uppercase tracking-wide rounded-md transition-colors duration-200 ease-in-out
    appearance-none outline-none focus:outline-none focus:ring-0 focus:ring-offset-0
    ${
      isValid
        ? "bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white cursor-pointer"
        : "bg-zinc-200 text-zinc-500 cursor-not-allowed"
    }`}
              >
                Crear presupuesto
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
