'use client';

import { Bar, BarChart, XAxis, YAxis } from 'recharts';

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
import { expenses, type PaymentMethod } from '@/lib/data';
import { useTranslation } from '@/hooks/use-translation';

const paymentMethodData = expenses.reduce((acc, expense) => {
    const method = expense.paymentMethod;
    if (!acc[method]) {
        acc[method] = 0;
    }
    acc[method] += expense.amount;
    return acc;
}, {} as Record<PaymentMethod, number>);

const chartData = Object.entries(paymentMethodData).map(([method, amount]) => ({
  method,
  amount,
  fill: `hsl(var(--chart-${Object.keys(paymentMethodData).indexOf(method as PaymentMethod) + 1}))`
}));


const chartConfig = {
  amount: {
    label: 'Amount',
  },
  ...chartData.reduce((acc, item) => {
    acc[item.method] = {
      label: item.method,
      color: item.fill,
    }
    return acc;
  }, {} as ChartConfig)
} satisfies ChartConfig;

export function PaymentMethodChart() {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('charts.paymentMethod.title')}</CardTitle>
        <CardDescription>{t('charts.paymentMethod.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData.map(d => ({ ...d, method: t(`paymentMethods.${d.method.replace(/\s+/g, '').toLowerCase()}`) }))}
            layout="vertical"
            margin={{
              top: 0,
              right: 20,
              bottom: 0,
              left: 0,
            }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="method"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={100}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="amount"
              radius={8}
              layout="vertical"
            >
                {chartData.map((entry) => (
                    <div key={entry.method} style={{ backgroundColor: entry.fill }} />
                ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
