import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BudgetsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Budgets</h1>
      <Card>
        <CardHeader>
          <CardTitle>Track Your Budgets</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Here you will be able to set and manage your global and category-specific budgets. The app will notify you when you're approaching your limits.</p>
        </CardContent>
      </Card>
    </div>
  );
}
