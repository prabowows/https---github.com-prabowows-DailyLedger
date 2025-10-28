import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { transactionData } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';


const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts[0][0] + parts[parts.length - 1][0];
    }
    return name.substring(0, 2);
}

export function RecentTransactions() {
  const recentTransactions = transactionData.slice(0, 5);
  
  return (
    <div className="space-y-8">
      {recentTransactions.map((transaction) => (
        <div className="flex items-center" key={transaction.id}>
          <Avatar className="h-9 w-9">
            <AvatarFallback>{getInitials(transaction.description)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
              {transaction.description}
            </p>
            <p className="text-sm text-muted-foreground">{transaction.category}</p>
          </div>
          <div className={cn("ml-auto font-medium", transaction.type === 'expense' ? 'text-destructive' : 'text-emerald-600' )}>
            {transaction.type === 'expense' ? '-' : '+'}
            {formatCurrency(transaction.amount)}
          </div>
        </div>
      ))}
    </div>
  );
}
