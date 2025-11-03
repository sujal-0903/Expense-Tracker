import { create } from "zustand";

interface Expense {
    id:string;
    title:string;
    amount:number;
    category:string;
    date:string;
}

interface ExpenseStore{
    salary:number;
    expenses:Expense[];
    addExpense:(e:Expense) => void;
    setSalary: (amount:number) => void;
    getTotalExpense: () =>number;
    getRemaining: () => number;
}


export const useExpenseStore = create<ExpenseStore>((set, get) => ({
    salary: 0,
    expenses: [],
    addExpense: (e: Expense) => set((state) => ({ expenses: [...state.expenses, e] })),
    setSalary: (amount: number) => set({ salary: amount }),
    getTotalExpense: () => get().expenses.reduce((sum, ex) => sum + ex.amount, 0),
    getRemaining: () => get().salary - get().expenses.reduce((sum, ex) => sum + ex.amount, 0),
}))