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
import { expenses, userProfile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { FileDown, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useEffect, useState } from 'react';
import { AddExpenseDialog } from '@/components/add-expense-dialog';
import { useTranslation } from '@/hooks/use-translation';

export default function ExpensesPage() {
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
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{t('expenses.title')}</h1>
        <div className="flex gap-2">
          <AddExpenseDialog>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('expenses.addExpense')}
            </Button>
          </AddExpenseDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                {t('expenses.export')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>CSV</DropdownMenuItem>
              <DropdownMenuItem>PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t('expenses.allExpenses')}</CardTitle>
          <CardDescription>{t('expenses.listDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('expenses.table.category')}</TableHead>
                <TableHead>{t('expenses.table.description')}</TableHead>
                <TableHead>{t('expenses.table.date')}</TableHead>
                <TableHead>{t('expenses.table.paymentMethod')}</TableHead>
                <TableHead className="text-right">{t('expenses.table.amount')}</TableHead>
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
                  <TableCell>{t(`paymentMethods.${expense.paymentMethod.replace(/\s+/g, '').toLowerCase()}`)}</TableCell>
                  <TableCell className="text-right">{isClient ? currencyFormatter.format(expense.amount) : ''}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
