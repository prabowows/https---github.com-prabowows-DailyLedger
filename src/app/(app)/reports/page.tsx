import { Overview } from '@/components/dashboard/overview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
      </div>
       <Card>
        <CardHeader>
            <CardTitle>Spending Overview</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
            <Overview />
        </CardContent>
       </Card>
    </div>
  );
}
