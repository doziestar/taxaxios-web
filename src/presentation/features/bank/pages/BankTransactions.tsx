import { Card } from '@presentation/components/ui/Card'

export function BankTransactions() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Transactions</h1>
        <p className="text-muted-foreground mt-2">View and manage all transactions</p>
      </div>

      <Card className="p-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">No transactions found</p>
        </div>
      </Card>
    </div>
  )
}

