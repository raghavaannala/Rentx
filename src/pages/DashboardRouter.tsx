import { useAuth } from "@/contexts/AuthContext"
import { Skeleton } from "@/components/ui/skeleton"
import OwnerDashboard from "./OwnerDashboard"
import CustomerDashboard from "./CustomerDashboard"

export default function DashboardRouter() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-md">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    )
  }

  if (!user) {
    return null // This should be handled by ProtectedRoute
  }

  // Route to appropriate dashboard based on user role
  if (user.role === 'owner') {
    return <OwnerDashboard />
  } else {
    return <CustomerDashboard />
  }
}
