import { useState } from "react";
import { motion } from "framer-motion";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { toast } from "sonner";

import { useBudget } from "../../hooks/useBudget";
import { AmountDisplay } from "../mount/AmountDisplay";

import { sleep } from "../../utils/sleep";
import { LoadingSpinner } from "../spinner/LodingSpinner";

export const BudgetTracker = () => {
  const { state, totalExpenses, remainingBudget, dispatch } = useBudget();
  const [loading, setLoading] = useState(false);

  // Cálculo seguro del porcentaje
  const percentage = state.budget
    ? Number(((totalExpenses / state.budget) * 100).toFixed(2))
    : 0;

  // Color según el porcentaje
  const progressColor =
    percentage < 30 ? "#22c55e" : percentage < 75 ? "#eab308" : "#ef4444";

  // Reset del presupuesto con feedback y spinner
  const handleReset = async () => {
    const confirmed = window.confirm("¿Estás seguro de resetear el presupuesto?");
    if (!confirmed) return;

    setLoading(true);
    await sleep(2500);
    dispatch({ type: "reset" });
    toast.success("Presupuesto reseteado");
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="backdrop-blur-xl bg-white/70 rounded-3xl border border-zinc-200/40 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Chart Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center p-12 bg-gradient-to-br from-zinc-50 to-zinc-100 border-b lg:border-b-0 lg:border-r border-zinc-200/40"
            >
              <div className="w-full max-w-xs aspect-square rounded-full p-6 bg-white/60 shadow-inner border border-zinc-200/40 backdrop-blur-md">
                <CircularProgressbar
                  value={percentage}
                  text={`${percentage}%`}
                  styles={buildStyles({
                    pathColor: progressColor,
                    textColor: progressColor,
                    trailColor: "#e5e7eb",
                    textSize: "16px",
                  })}
                />
              </div>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col items-center justify-center gap-10 p-10"
            >
              {/* Reset Button */}
              <motion.button
                onClick={handleReset}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 350 }}
                className="cursor-pointer px-7 py-3 text-sm font-medium 
                           bg-white/60 border border-zinc-300
                           rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.05)]
                           hover:bg-white/80 backdrop-blur-lg 
                           transition-all duration-300"
                aria-label="Resetear presupuesto"
              >
                Resetear presupuesto
              </motion.button>

              {/* Stats Display */}
              <div className="w-full space-y-10">
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <AmountDisplay label="Presupuesto" amount={state.budget} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 }}
                  className="border-t border-zinc-200/40 pt-8"
                >
                  <AmountDisplay label="Disponible" amount={remainingBudget} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 }}
                  className="border-t border-zinc-200/40 pt-8"
                >
                  <AmountDisplay label="Gastado" amount={totalExpenses} />
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      )}
    </motion.div>
  );
};
