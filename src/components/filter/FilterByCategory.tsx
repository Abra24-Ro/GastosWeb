import { categories } from "../../data/categories.data";
import { ChevronDown } from "lucide-react";
import { useBudget } from "../../hooks/useBudget";
import type { ChangeEvent } from "react";

export const FilterByCategory = () => {
  const { dispatch } = useBudget();

  const handleFilterCategory = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch({
      type: "add-filter-category",
      payload: { id: e.target.value },
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <form className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
        {/* Label */}
        <label
          htmlFor="category"
          className="block text-sm font-semibold text-zinc-800 mb-3"
        >
          Filtrar por categoría
        </label>

        <div className="relative">
          {/* Select */}
          <select
            onChange={handleFilterCategory}
            name="category"
            id="category"
            className="
              w-full appearance-none bg-white
              border border-zinc-300 rounded-lg
              px-4 pr-10 py-3
              text-sm text-zinc-900 font-medium
              shadow-inner
              focus:outline-none focus:ring-2 focus:ring-zinc-900/30
              hover:border-zinc-400
              transition-all
            "
          >
            <option value="" className="text-zinc-500">
              Todas las categorías
            </option>

            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Icono Lucide */}
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          </div>
        </div>
      </form>
    </div>
  );
};
