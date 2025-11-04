import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    date: string;
}

interface ExpenseStore {
    salary: number;
    expenses: Expense[];
    addExpense: (e: Expense) => void;
    setSalary: (amount: number) => void;
    getTotalExpense: () => number;
    getRemaining: () => number;
    clearAll:()=>void
}


export const useExpenseStore = create<ExpenseStore>()(
    persist(
        (set, get) => ({
            salary: 0,
            expenses: [],
            addExpense: (e: Expense) => set((state) => ({ expenses: [...state.expenses, e] })),
            setSalary: (amount: number) => set({ salary: amount }),
            getTotalExpense: () => get().expenses.reduce((sum, ex) => sum + ex.amount, 0),
            getRemaining: () => get().salary - get().expenses.reduce((sum, ex) => sum + ex.amount, 0),
            clearAll:()=> set({salary:0,expenses:[]})
        }

        ),
        {
            name: 'expense-storage', 
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
)