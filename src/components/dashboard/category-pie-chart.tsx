'use client';

import * as React from 'react';
import { Pie, PieChart } from 'recharts';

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
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { useTranslation } from '@/hooks/use-translation';

type CategoryChartData = {
  category: string;
  amount: number;
  fill: string;
};

type CategoryPieChartProps = {
  data: CategoryChartData[];
};

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const { t } = useTranslation();
  const chartConfig = React.useMemo(() => {
    const config: ChartConfig = {};
    data.forEach(item => {
      config[item.category] = {
        label: item.category,
        color: item.fill,
      };
    });
    return config;
  }, [data]);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{t('charts.categoryPie.title')}</CardTitle>
        <CardDescription>{t('charts.categoryPie.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="category" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
