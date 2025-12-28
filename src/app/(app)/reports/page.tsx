'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DateRangePicker } from "@/components/reports/date-range-picker";
import { CategoryPieChart } from "@/components/dashboard/category-pie-chart";
import { categories, expenses } from "@/lib/data";
import { DailySpendingChart } from "@/components/dashboard/daily-spending-chart";

export default function ReportsPage() {
    const categoryTotals = categories.map(cat => ({
        category: cat.name,
        amount: expenses
          .filter(exp => exp.category.id === cat.id)
          .reduce((sum, exp) => sum + exp.amount, 0),
        fill: cat.color,
      })).filter(ct => ct.amount > 0);
    
      const dailySpending = Array.from({ length: 30 }, (_, i) => {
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


  return (
    <div className="flex flex-col gap-6">
       <div className="flex justify-between items-center">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Reports</h1>
            <div className="flex items-center gap-4">
                <DateRangePicker />
                <Button>Generate Report</Button>
            </div>
       </div>
      <Card>
        <CardHeader>
          <CardTitle>Expense Overview</CardTitle>
          <CardDescription>A summary of your expenses for the selected period.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <CategoryPieChart data={categoryTotals} />
          <DailySpendingChart data={dailySpending} />
        </CardContent>
      </Card>
    </div>
  );
}
