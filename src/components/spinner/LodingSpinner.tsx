import { motion } from "framer-motion";

export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="w-6 h-6 border-4 border-emerald-500/30 border-t-emerald-500 
                   rounded-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};
