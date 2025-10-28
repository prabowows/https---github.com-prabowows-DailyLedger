import { transactionData } from '@/lib/data';
import { columns } from './columns';
import { DataTable } from './data-table';
import { AddTransactionSheet } from '@/components/add-transaction-sheet';

export default function TransactionsPage() {
  return (
    <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground">
            Here&apos;s a list of your recent transactions.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <AddTransactionSheet />
        </div>
      </div>
      <DataTable data={transactionData} columns={columns} />
    </div>
  );
}
