import { Card } from '@presentation/components/ui/Card'
import { Button } from '@presentation/components/ui/Button'

export function CompanyDocuments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="text-muted-foreground mt-2">Manage your company documents</p>
        </div>
        <Button>Upload Document</Button>
      </div>

      <Card className="p-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">No documents found</p>
          <Button variant="outline" className="mt-4">
            Upload First Document
          </Button>
        </div>
      </Card>
    </div>
  )
}

