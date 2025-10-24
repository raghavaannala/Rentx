import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Search, Users, TrendingUp, Shield, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<'owner' | 'customer' | null>(null)
  const navigate = useNavigate()

  const handleRoleSelect = (role: 'owner' | 'customer') => {
    setSelectedRole(role)
  }

  const handleContinue = () => {
    if (selectedRole) {
      // Store the selected role in localStorage for the signup process
      localStorage.setItem('selected_role', selectedRole)
      navigate('/signup')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-600 mb-4">Welcome to RentX</h1>
          <p className="text-xl text-gray-600 mb-2">IoT Equipment Rental Platform</p>
          <p className="text-lg text-gray-500 mb-6">Tell us what you're looking for</p>
          
          {/* Visual indicator */}
          <div className="flex justify-center items-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <span className="text-sm font-medium text-indigo-600">Choose Your Role</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <span className="text-sm text-gray-500">Create Account</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <span className="text-sm text-gray-500">Start Using RentX</span>
            </div>
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Customer Card */}
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:shadow-xl relative ${
              selectedRole === 'customer' 
                ? 'ring-4 ring-blue-500 shadow-xl transform scale-105 bg-blue-50' 
                : 'hover:shadow-lg hover:transform hover:scale-102 border-2 border-gray-200'
            }`}
            onClick={() => handleRoleSelect('customer')}
          >
            {selectedRole === 'customer' && (
              <div className="absolute top-4 right-4 bg-blue-500 text-white rounded-full p-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl w-24 h-24 flex items-center justify-center shadow-lg">
                <div className="relative">
                  <Search className="h-10 w-10 text-white" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xs">🔍</span>
                  </div>
                </div>
              </div>
              <CardTitle className="text-2xl text-gray-900 mb-2">I Need Equipment</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Find and rent equipment for your projects
              </CardDescription>
              <div className="mt-3 flex justify-center">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 px-3 py-1">
                  🏗️ Perfect for Contractors
                </Badge>
              </div>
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
            className={`cursor-pointer transition-all duration-300 hover:shadow-xl relative ${
              selectedRole === 'owner' 
                ? 'ring-4 ring-green-500 shadow-xl transform scale-105 bg-green-50' 
                : 'hover:shadow-lg hover:transform hover:scale-102 border-2 border-gray-200'
            }`}
            onClick={() => handleRoleSelect('owner')}
          >
            {selectedRole === 'owner' && (
              <div className="absolute top-4 right-4 bg-green-500 text-white rounded-full p-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-6 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl w-24 h-24 flex items-center justify-center shadow-lg">
                <div className="relative">
                  <TrendingUp className="h-10 w-10 text-white" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xs">💰</span>
                  </div>
                </div>
              </div>
              <CardTitle className="text-2xl text-gray-900 mb-2">I Have Equipment</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Rent out your equipment and earn money
              </CardDescription>
              <div className="mt-3 flex justify-center">
                <Badge variant="secondary" className="bg-green-100 text-green-700 px-3 py-1">
                  🏢 Perfect for Business Owners
                </Badge>
              </div>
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
            disabled={!selectedRole}
            size="lg"
            className={`px-12 py-3 text-lg transition-all duration-300 ${
              selectedRole 
                ? selectedRole === 'customer' 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'bg-green-600 hover:bg-green-700'
                : 'bg-gray-400'
            }`}
          >
            {selectedRole ? (
              <>
                Continue as {selectedRole === 'customer' ? 'Equipment Renter' : 'Equipment Owner'}
                <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            ) : (
              'Please select your role to continue'
            )}
          </Button>
          
          {selectedRole && (
            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-500">
                You can always change this later in your account settings
              </p>
              <div className="flex justify-center space-x-4 text-xs text-gray-400">
                <span>✓ Free to join</span>
                <span>✓ No setup fees</span>
                <span>✓ Cancel anytime</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p className="text-sm">
            Already have an account? 
            <button 
              onClick={() => navigate('/login')}
              className="text-indigo-600 hover:text-indigo-700 font-medium ml-1"
            >
              Sign in here
            </button>
          </p>
          {selectedRole && (
            <p className="text-xs mt-2">
              Or{" "}
              <button 
                onClick={() => navigate(`/login?role=${selectedRole}`)}
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                sign in as {selectedRole === 'customer' ? 'renter' : 'owner'}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
