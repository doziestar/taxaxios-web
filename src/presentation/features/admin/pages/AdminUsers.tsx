import { Card } from '@presentation/components/ui/Card'
import { Button } from '@presentation/components/ui/Button'

export function AdminUsers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="text-muted-foreground mt-2">Manage all system users</p>
        </div>
        <Button>Add User</Button>
      </div>

      <Card className="p-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">No users found</p>
          <Button variant="outline" className="mt-4">
            Create First User
          </Button>
        </div>
      </Card>
    </div>
  )
}

