'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { budgets, categories, userProfile } from '@/lib/data';
import { useTranslation } from '@/hooks/use-translation';
import { PlusCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BudgetsPage() {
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
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{t('budgets.title')}</h1>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('budgets.addBudget')}
            </Button>
        </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {budgets.map(budget => {
          const category = budget.categoryId ? categories.find(c => c.id === budget.categoryId) : null;
          const budgetName = category ? t(`categories.${category.name.toLowerCase()}`) : t('budgets.overall');
          const progress = (budget.spent / budget.amount) * 100;
          return (
            <Card key={budget.id}>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>{budgetName}</span>
                    <span className={`text-lg font-semibold ${progress > 100 ? 'text-destructive' : ''}`}>
                        {isClient ? currencyFormatter.format(budget.amount) : `$${budget.amount.toFixed(2)}`}
                    </span>
                </CardTitle>
                <CardDescription>
                  {t('budgets.spent')} {isClient ? currencyFormatter.format(budget.spent) : `$${budget.spent.toFixed(2)}`} {t('budgets.of')} {isClient ? currencyFormatter.format(budget.amount) : `$${budget.amount.toFixed(2)}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={progress} className="h-2" />
                <div className="text-xs text-muted-foreground mt-2">{progress.toFixed(0)}% {t('budgets.used')}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
