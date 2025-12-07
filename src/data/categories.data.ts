import type { Category } from "../interfaces/category.interface";

export const categories: Category[] = [
  {
    id: "saving",
    name: "Ahorro",
    icon: "ahorro",
    color: "text-emerald-600",
  },
  {
    id: "food",
    name: "Comida",
    icon: "comida",
    color: "text-orange-500",
  },
  {
    id: "home",
    name: "Casa",
    icon: "casa",
    color: "text-blue-600",
  },
  {
    id: "misc",
    name: "Gastos Varios",
    icon: "gastos",
    color: "text-zinc-600",
  },
  {
    id: "leisure",
    name: "Ocio",
    icon: "ocio",
    color: "text-purple-600",
  },
  {
    id: "health",
    name: "Salud",
    icon: "salud",
    color: "text-rose-500",
  },
  {
    id: "subscriptions",
    name: "Suscripciones",
    icon: "suscripciones",
    color: "text-indigo-600",
  },
];
