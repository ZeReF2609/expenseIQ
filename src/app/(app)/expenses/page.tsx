import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExpensesPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Expenses</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where you will see a detailed list of all your expenses. You will be able to add, edit, delete, and filter your transactions.</p>
        </CardContent>
      </Card>
    </div>
  );
}
