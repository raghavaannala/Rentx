import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Search, Users, TrendingUp, Shield, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { useNotification } from "@/contexts/NotificationContext"

export default function GoogleRoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<'owner' | 'customer' | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { updateUser } = useAuth()
  const { addNotification } = useNotification()

  const handleRoleSelect = (role: 'owner' | 'customer') => {
    setSelectedRole(role)
  }

  const handleContinue = async () => {
    if (selectedRole && !isSubmitting) {
      setIsSubmitting(true)
      
      try {
        // Update the user's role
        updateUser({ role: selectedRole })
        
        // Clear the Google login flag
        localStorage.removeItem('google_login_needs_role')
        
        addNotification({
          type: 'success',
          title: 'Welcome!',
          message: `You have been successfully set up as ${selectedRole === 'owner' ? 'an owner' : 'a customer'}.`
        })
        
        // Navigate to dashboard
        navigate('/dashboard')
      } catch (error) {
        addNotification({
          type: 'error',
          title: 'Setup Error',
          message: 'Failed to set up your account. Please try again.'
        })
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-600 mb-4">Welcome to RentX!</h1>
          <p className="text-xl text-gray-600 mb-2">Complete your account setup</p>
          <p className="text-lg text-gray-500">Choose how you want to use RentX</p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Customer Card */}
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:shadow-xl ${
              selectedRole === 'customer' 
                ? 'ring-4 ring-indigo-500 shadow-xl transform scale-105' 
                : 'hover:shadow-lg hover:transform hover:scale-102'
            }`}
            onClick={() => handleRoleSelect('customer')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center">
                <Search className="h-10 w-10 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-gray-900">I want to Rent Equipment</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Find and rent equipment for your projects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Package className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Browse thousands of equipment options</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Shield className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Real-time IoT monitoring and tracking</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Star className="h-5 w-5 mr-3 text-blue-600" />
                  <span>Verified owners and quality equipment</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Users className="h-5 w-5 mr-3 text-blue-600" />
                  <span>24/7 customer support</span>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500 text-center">
                  Perfect for contractors, builders, and project managers
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Owner Card */}
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:shadow-xl ${
              selectedRole === 'owner' 
                ? 'ring-4 ring-indigo-500 shadow-xl transform scale-105' 
                : 'hover:shadow-lg hover:transform hover:scale-102'
            }`}
            onClick={() => handleRoleSelect('owner')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 bg-green-100 rounded-full w-20 h-20 flex items-center justify-center">
                <TrendingUp className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-gray-900">I want to List My Equipment</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Earn money by renting out your equipment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <TrendingUp className="h-5 w-5 mr-3 text-green-600" />
                  <span>Generate passive income from idle equipment</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Shield className="h-5 w-5 mr-3 text-green-600" />
                  <span>IoT monitoring protects your assets</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Users className="h-5 w-5 mr-3 text-green-600" />
                  <span>Reach thousands of potential renters</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Package className="h-5 w-5 mr-3 text-green-600" />
                  <span>Easy equipment management dashboard</span>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500 text-center">
                  Perfect for equipment owners and rental businesses
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <Button 
            onClick={handleContinue}
            disabled={!selectedRole || isSubmitting}
            size="lg"
            className="px-12 py-3 text-lg"
          >
            {isSubmitting ? 'Setting up...' : selectedRole ? `Continue as ${selectedRole === 'customer' ? 'Renter' : 'Owner'}` : 'Select an option to continue'}
          </Button>
          
          {selectedRole && (
            <p className="text-sm text-gray-500 mt-3">
              You can always change this later in your account settings
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
