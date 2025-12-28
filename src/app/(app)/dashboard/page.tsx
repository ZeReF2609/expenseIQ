'use client';

import {
  ArrowDownUp,
  CreditCard,
  DollarSign,
  PlusCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { CategoryPieChart } from '@/components/dashboard/category-pie-chart';
import { DailySpendingChart } from '@/components/dashboard/daily-spending-chart';
import { RecentExpensesTable } from '@/components/dashboard/recent-expenses-table';
import { expenses, categories, userProfile } from '@/lib/data';
import { MonthlySpendingChart } from '@/components/dashboard/monthly-spending-chart';
import { PaymentMethodChart } from '@/components/dashboard/payment-method-chart';

export default function DashboardPage() {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const categoryTotals = categories.map(cat => ({
    category: cat.name,
    amount: expenses
      .filter(exp => exp.category.id === cat.id)
      .reduce((sum, exp) => sum + exp.amount, 0),
    fill: cat.color,
  })).filter(ct => ct.amount > 0);

  const topCategory = categoryTotals.reduce((max, cat) => cat.amount > max.amount ? cat : max, categoryTotals[0] || { category: 'N/A' });
  
  const dailySpending = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  })
  .reverse()
  .map(dateStr => {
    const spending = expenses
      .filter(e => e.date.startsWith(dateStr))
      .reduce((sum, e) => sum + e.amount, 0);
    return { date: dateStr, spending };
  });

  const currencyFormatter = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: userProfile.defaultCurrency,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Expense
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          title="Total Expenses (Month)"
          value={currencyFormatter.format(totalExpenses)}
          icon={<DollarSign />}
          description={`${((totalExpenses / userProfile.monthlyBudget) * 100).toFixed(0)}% of budget`}
        />
        <KpiCard
          title="Top Category"
          value={topCategory.category}
          icon={<CreditCard />}
          description={currencyFormatter.format(topCategory.amount)}
        />
        <KpiCard
          title="Transactions"
          value={`+${expenses.length}`}
          icon={<ArrowDownUp />}
          description="in the last month"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <DailySpendingChart data={dailySpending} />
        </div>
        <div className="lg:col-span-3">
          <CategoryPieChart data={categoryTotals} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MonthlySpendingChart />
        <PaymentMethodChart />
      </div>
      
      <RecentExpensesTable expenses={expenses.slice(0, 5)} />
    </div>
  );
}
