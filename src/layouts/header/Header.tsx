import { PlusIcon, Wallet } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contenedor principal */}
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Marca */}
          <div className="flex items-center gap-3">
            <Wallet className="w-6 h-6 text-emerald-600" />

            <h1 className="text-base sm:text-lg md:text-xl font-semibold text-zinc-900 tracking-tight">
              Planificador de Gastos
            </h1>
          </div>

          {/* Botón acción */}
          <button
            className="cursor-not-allowed flex items-center gap-2 
            text-sm font-medium text-zinc-600 
            hover:text-emerald-600 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            <span className="hidden sm:inline lg:inline">
              Nuevo presupuesto
            </span>
          </button>

        </div>
      </div>
    </header>
  );
};
