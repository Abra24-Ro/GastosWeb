import { currentFormatter } from "../../utils/currentFormatter";

interface Props {
  label: string;
  amount: number;
}

export const AmountDisplay = ({ label, amount }: Props) => {
  return (
    <div className="w-full text-center">
      {/* Label */}
      <p className="text-xs font-semibold text-zinc-500 tracking-wide mb-1">
        {label}
      </p>

      {/* Amount */}
      <p
        className="text-3xl sm:text-4xl font-light text-zinc-900 select-none"
        aria-label={`Monto de ${label.toLowerCase()}`}
      >
        {currentFormatter(amount)}
      </p>
    </div>
  );
};
