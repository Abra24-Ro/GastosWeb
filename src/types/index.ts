export type Expense = {
  id: string;
  expenseName: string;
  amount: number;
  category: string;
  date: Date;
};

export type DrafExpense = Omit<Expense, "id">;

export type ValuePiece = Date | null;
export type Value = ValuePiece | [ValuePiece, ValuePiece];
