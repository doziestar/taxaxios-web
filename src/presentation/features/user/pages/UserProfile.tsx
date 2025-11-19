import { useAuth } from '@infrastructure/auth/AuthProvider'
import { Card } from '@presentation/components/ui/Card'

export function UserProfile() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your profile information</p>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <p className="text-base font-medium mt-1">{user?.email}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">First Name</label>
            <p className="text-base font-medium mt-1">{user?.firstName}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Last Name</label>
            <p className="text-base font-medium mt-1">{user?.lastName}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Role</label>
            <p className="text-base font-medium mt-1 capitalize">{user?.role}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Status</label>
            <p className="text-base font-medium mt-1">
              {user?.isActive ? (
                <span className="text-green-600">Active</span>
              ) : (
                <span className="text-red-600">Inactive</span>
              )}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

