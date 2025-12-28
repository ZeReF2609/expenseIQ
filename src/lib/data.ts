import type { UserProfile, Category, Expense } from './types';

export const userProfile: UserProfile = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/1/100/100',
  defaultCurrency: 'USD',
  monthlyBudget: 2500,
};

export const categories: Category[] = [
  { id: 'cat-1', name: 'Food', color: 'hsl(var(--chart-1))' },
  { id: 'cat-2', name: 'Transport', color: 'hsl(var(--chart-2))' },
  { id: 'cat-3', name: 'Utilities', color: 'hsl(var(--chart-3))' },
  { id: 'cat-4', name: 'Entertainment', color: 'hsl(var(--chart-4))' },
  { id: 'cat-5', name: 'Health', color: 'hsl(var(--chart-5))' },
  { id: 'cat-6', name: 'Other', color: 'hsl(var(--muted-foreground))' },
];

const today = new Date();
const expensesData: Omit<Expense, 'id' | 'category'>[] = [
  { date: new Date(today.setDate(today.getDate() - 1)).toISOString(), amount: 12.50, paymentMethod: 'Credit Card', description: 'Lunch at Cafe', categoryId: 'cat-1' },
  { date: new Date(today.setDate(today.getDate() - 1)).toISOString(), amount: 30.00, paymentMethod: 'Debit Card', description: 'Train ticket', categoryId: 'cat-2' },
  { date: new Date(today.setDate(today.getDate() - 1)).toISOString(), amount: 25.00, paymentMethod: 'Credit Card', description: 'Movie tickets', categoryId: 'cat-4' },
  { date: new Date(today.setDate(today.getDate() - 2)).toISOString(), amount: 75.20, paymentMethod: 'Credit Card', description: 'Groceries for the week', categoryId: 'cat-1' },
  { date: new Date(today.setDate(today.getDate() - 2)).toISOString(), amount: 55.00, paymentMethod: 'Digital Wallet', description: 'Electricity bill', categoryId: 'cat-3' },
  { date: new Date(today.setDate(today.getDate() - 3)).toISOString(), amount: 22.00, paymentMethod: 'Cash', description: 'Morning coffee & pastry', categoryId: 'cat-1' },
  { date: new Date(today.setDate(today.getDate() - 3)).toISOString(), amount: 15.00, paymentMethod: 'Debit Card', description: 'Bus fare', categoryId: 'cat-2' },
  { date: new Date(today.setDate(today.getDate() - 4)).toISOString(), amount: 45.00, paymentMethod: 'Credit Card', description: 'Dinner with friends', categoryId: 'cat-1' },
  { date: new Date(today.setDate(today.getDate() - 5)).toISOString(), amount: 120.00, paymentMethod: 'Credit Card', description: 'Concert ticket', categoryId: 'cat-4' },
  { date: new Date(today.setDate(today.getDate() - 6)).toISOString(), amount: 50.00, paymentMethod: 'Digital Wallet', description: 'Internet bill', categoryId: 'cat-3' },
  { date: new Date(today.setDate(today.getDate() - 7)).toISOString(), amount: 35.75, paymentMethod: 'Debit Card', description: 'Pharmacy', categoryId: 'cat-5' },
  { date: new Date(today.setDate(today.getDate() - 8)).toISOString(), amount: 8.99, paymentMethod: 'Cash', description: 'New book', categoryId: 'cat-6' },
];

export const expenses: Expense[] = expensesData.map((exp, index) => ({
  id: `exp-${index + 1}`,
  ...exp,
  category: categories.find(c => c.id === (exp as any).categoryId)!,
}));
