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
};

export type PaymentMethod = 'Cash' | 'Debit Card' | 'Credit Card' | 'Digital Wallet';

export type Expense = {
  id: string;
  date: string;
  amount: number;
  category: Category;
  paymentMethod: PaymentMethod;
  description: string;
  tag?: 'Personal' | 'Reimbursable';
  receiptUrl?: string;
};
