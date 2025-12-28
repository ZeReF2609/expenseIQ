import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Categories</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Expense Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where you will manage your expense categories. You can create new ones, edit existing ones, and assign custom colors and icons.</p>
        </CardContent>
      </Card>
    </div>
  );
}
