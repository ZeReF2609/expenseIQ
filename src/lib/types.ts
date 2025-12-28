import { LucideIcon } from "lucide-react";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  defaultCurrency: string;
  monthlyBudget: number;
};

export type Category = {
  id: string;
  name: string;
  color: string;
  icon?: keyof typeof import('lucide-react');
};

export type PaymentMethod = 'Cash' | 'Debit Card' | 'Credit Card' | 'Digital Wallet';

export type Expense = {
  id:string;
  date: string;
  amount: number;
  category: Category;
  categoryId: string;
  paymentMethod: PaymentMethod;
  description: string;
  tag?: 'Personal' | 'Reimbursable';
  receiptUrl?: string;
};

export type Budget = {
    id: string;
    categoryId: string | null;
    amount: number;
    spent: number;
}
