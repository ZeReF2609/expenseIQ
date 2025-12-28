'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Expense } from '@/lib/types';
import { userProfile } from '@/lib/data';
import { useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';

type RecentExpensesTableProps = {
  expenses: Expense[];
};

export function RecentExpensesTable({ expenses }: RecentExpensesTableProps) {
  const [isClient, setIsClient] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const currencyFormatter = new Intl.NumberFormat(isClient ? undefined : 'en-US', {
    style: 'currency',
    currency: userProfile.defaultCurrency,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('dashboard.recentExpenses.title')}</CardTitle>
        <CardDescription>{t('dashboard.recentExpenses.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('dashboard.recentExpenses.table.category')}</TableHead>
              <TableHead>{t('dashboard.recentExpenses.table.description')}</TableHead>
              <TableHead>{t('dashboard.recentExpenses.table.date')}</TableHead>
              <TableHead className="text-right">{t('dashboard.recentExpenses.table.amount')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell>
                  <Badge variant="outline" style={{ borderColor: expense.category.color, color: expense.category.color }}>
                    {t(`categories.${expense.category.name.toLowerCase()}`)}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{expense.description}</TableCell>
                <TableCell>{isClient ? new Date(expense.date).toLocaleDateString() : ''}</TableCell>
                <TableCell className="text-right">{isClient ? currencyFormatter.format(expense.amount) : ''}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
