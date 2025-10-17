'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transaction, Budget, Category, UserSettings, FinancialGoal } from '@/types';
import { format } from 'date-fns';

interface BudgetContextType {
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
  goals: FinancialGoal[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  addBudget: (budget: Omit<Budget, 'id' | 'spent'>) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  deleteCategory: (id: string) => void;
  addGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoal: (id: string, goal: Partial<FinancialGoal>) => void;
  deleteGoal: (id: string) => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

const defaultCategories: Category[] = [
  { id: '1', name: 'Salary', type: 'income', icon: '💰', color: 'emerald' },
  { id: '2', name: 'Freelance', type: 'income', icon: '💼', color: 'teal' },
  { id: '3', name: 'Investments', type: 'income', icon: '📈', color: 'green' },
  { id: '4', name: 'Groceries', type: 'expense', icon: '🛒', color: 'blue' },
  { id: '5', name: 'Transportation', type: 'expense', icon: '🚗', color: 'purple' },
  { id: '6', name: 'Entertainment', type: 'expense', icon: '🎬', color: 'pink' },
  { id: '7', name: 'Utilities', type: 'expense', icon: '⚡', color: 'orange' },
  { id: '8', name: 'Healthcare', type: 'expense', icon: '🏥', color: 'red' },
  { id: '9', name: 'Rent', type: 'expense', icon: '🏠', color: 'indigo' },
];

const generateMockData = () => {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const isIncome = Math.random() > 0.7;
    const categories = isIncome 
      ? defaultCategories.filter(c => c.type === 'income')
      : defaultCategories.filter(c => c.type === 'expense');
    
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    transactions.push({
      id: `trans-${i}`,
      type: isIncome ? 'income' : 'expense',
      amount: isIncome ? Math.floor(Math.random() * 3000) + 1000 : Math.floor(Math.random() * 500) + 50,
      category: category.name,
      description: isIncome ? `${category.name} payment` : `${category.name} expense`,
      date: date,
      notes: ''
    });
  }
  
  return transactions;
};

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [goals, setGoals] = useState<FinancialGoal[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('budgetData');
    if (stored) {
      const data = JSON.parse(stored);
      setTransactions(data.transactions.map((t: Transaction) => ({ ...t, date: new Date(t.date) })));
      setBudgets(data.budgets || []);
      setCategories(data.categories || defaultCategories);
      setGoals(data.goals?.map((g: FinancialGoal) => ({ ...g, deadline: new Date(g.deadline) })) || []);
    } else {
      const mockTransactions = generateMockData();
      setTransactions(mockTransactions);
      
      const currentMonth = format(new Date(), 'yyyy-MM');
      const mockBudgets: Budget[] = [
        { id: 'b1', category: 'Groceries', limit: 800, spent: 0, month: currentMonth },
        { id: 'b2', category: 'Transportation', limit: 300, spent: 0, month: currentMonth },
        { id: 'b3', category: 'Entertainment', limit: 200, spent: 0, month: currentMonth },
        { id: 'b4', category: 'Utilities', limit: 250, spent: 0, month: currentMonth },
      ];
      setBudgets(mockBudgets);
      
      const mockGoals: FinancialGoal[] = [
        { id: 'g1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 3500, deadline: new Date(2025, 11, 31) },
        { id: 'g2', name: 'Vacation', targetAmount: 3000, currentAmount: 1200, deadline: new Date(2025, 6, 1) },
      ];
      setGoals(mockGoals);
    }
  }, []);

  useEffect(() => {
    if (transactions.length > 0) {
      const data = {
        transactions,
        budgets,
        categories,
        goals
      };
      localStorage.setItem('budgetData', JSON.stringify(data));
    }
  }, [transactions, budgets, categories, goals]);

  useEffect(() => {
    const currentMonth = format(new Date(), 'yyyy-MM');
    const updatedBudgets = budgets.map(budget => {
      if (budget.month === currentMonth) {
        const spent = transactions
          .filter(t => 
            t.type === 'expense' && 
            t.category === budget.category &&
            format(t.date, 'yyyy-MM') === currentMonth
          )
          .reduce((sum, t) => sum + t.amount, 0);
        return { ...budget, spent };
      }
      return budget;
    });
    
    if (JSON.stringify(updatedBudgets) !== JSON.stringify(budgets)) {
      setBudgets(updatedBudgets);
    }
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: `trans-${Date.now()}`,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const addBudget = (budget: Omit<Budget, 'id' | 'spent'>) => {
    const newBudget: Budget = {
      ...budget,
      id: `budget-${Date.now()}`,
      spent: 0,
    };
    setBudgets([...budgets, newBudget]);
  };

  const updateBudget = (id: string, updates: Partial<Budget>) => {
    setBudgets(budgets.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const deleteBudget = (id: string) => {
    setBudgets(budgets.filter(b => b.id !== id));
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: `cat-${Date.now()}`,
    };
    setCategories([...categories, newCategory]);
  };

  const deleteCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const addGoal = (goal: Omit<FinancialGoal, 'id'>) => {
    const newGoal: FinancialGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
    };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id: string, updates: Partial<FinancialGoal>) => {
    setGoals(goals.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        budgets,
        categories,
        goals,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        addBudget,
        updateBudget,
        deleteBudget,
        addCategory,
        deleteCategory,
        addGoal,
        updateGoal,
        deleteGoal,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
}
