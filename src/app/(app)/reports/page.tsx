import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Reports</h1>
      <Card>
        <CardHeader>
          <CardTitle>Generate and Export Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This section will allow you to generate detailed expense reports by date range, category, and more. You'll also be able to export them to PDF and Excel formats.</p>
        </CardContent>
      </Card>
    </div>
  );
}
