'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { expenses } from '@/lib/data';
import { useTranslation } from '@/hooks/use-translation';

const monthlyData = expenses.reduce((acc, expense) => {
  const month = new Date(expense.date).toLocaleString('default', { month: 'short' });
  if (!acc[month]) {
    acc[month] = 0;
  }
  acc[month] += expense.amount;
  return acc;
}, {} as Record<string, number>);

const chartData = Object.entries(monthlyData).map(([month, total]) => ({ month, total }));


const chartConfig = {
  total: {
    label: 'Total Spending',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function MonthlySpendingChart() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('charts.monthlySpending.title')}</CardTitle>
        <CardDescription>{t('charts.monthlySpending.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              right: 20,
              bottom: 20,
              left: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="total"
              type="monotone"
              stroke="var(--color-total)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
