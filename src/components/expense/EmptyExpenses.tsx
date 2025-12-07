import { Receipt } from "lucide-react";

export const EmptyExpenses = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
        <Receipt className="w-10 h-10 text-zinc-400" />
      </div>

      <h3 className="text-lg font-medium text-zinc-900 mb-2">
        No hay gastos registrados
      </h3>

      <p className="text-sm text-zinc-500 text-center max-w-sm">
        Comienza agregando tu primer gasto usando el botón flotante
      </p>
    </div>
  );
};
