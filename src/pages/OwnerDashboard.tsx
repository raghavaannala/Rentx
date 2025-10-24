import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Package, 
  Users, 
  TrendingUp, 
  Settings,
  LogOut,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  BarChart3,
  PlusCircle,
  Eye,
  Target,
  Lightbulb
} from "lucide-react"
import { Link } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { useNotification } from "@/contexts/NotificationContext"

export default function OwnerDashboard() {
  const { user, logout } = useAuth()
  const { addNotification } = useNotification()
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddEquipmentForm, setShowAddEquipmentForm] = useState(false)
  const [equipmentList, setEquipmentList] = useState<any[]>([])
  const [newEquipment, setNewEquipment] = useState({
    name: '',
    category: '',
    dailyRate: '',
    description: '',
    location: ''
  })

  const handleLogout = async () => {
    await logout()
    addNotification({
      type: 'success',
      title: 'Logged out',
      message: 'You have been successfully logged out.'
    })
    // Force redirect to role selection page (bypasses ProtectedRoute)
    window.location.href = '/'
  }

  const handleAddEquipment = () => {
    setShowAddEquipmentForm(true)
  }

  const handleSubmitEquipment = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newEquipment.name || !newEquipment.category || !newEquipment.dailyRate) {
      addNotification({
        type: 'error',
        title: 'Missing Information',
        message: 'Please fill in all required fields.'
      })
      return
    }

    const equipment = {
      id: Date.now().toString(),
      ...newEquipment,
      dailyRate: parseFloat(newEquipment.dailyRate),
      status: 'available',
      dateAdded: new Date().toLocaleDateString()
    }

    setEquipmentList([...equipmentList, equipment])
    setNewEquipment({ name: '', category: '', dailyRate: '', description: '', location: '' })
    setShowAddEquipmentForm(false)
    
    addNotification({
      type: 'success',
      title: 'Equipment Added',
      message: `${equipment.name} has been added to your listings!`
    })
  }

  const handleQuickAction = (action: string) => {
    if (action === 'Add Equipment') {
      handleAddEquipment()
    } else {
      addNotification({
        type: 'info',
        title: 'Feature Coming Soon',
        message: `${action} functionality will be available soon!`
      })
    }
  }

  const quickActions = [
    {
      title: "Add Equipment",
      description: "List new equipment for rent",
      icon: PlusCircle,
      color: "bg-green-500",
      action: "/add-equipment"
    },
    {
      title: "View Analytics",
      description: "Track your performance",
      icon: BarChart3,
      color: "bg-blue-500",
      action: "#analytics"
    },
    {
      title: "Manage Listings",
      description: "Edit your equipment",
      icon: Package,
      color: "bg-purple-500",
      action: "#listings"
    },
    {
      title: "Customer Requests",
      description: "Handle booking requests",
      icon: Users,
      color: "bg-orange-500",
      action: "#requests"
    }
  ]

  const businessTips = [
    {
      title: "Optimize Your Listings",
      description: "Add high-quality photos and detailed descriptions to attract more renters",
      icon: Target,
      color: "text-blue-600"
    },
    {
      title: "Competitive Pricing",
      description: "Research market rates to price your equipment competitively",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: "Quick Response",
      description: "Respond to inquiries within 2 hours to increase booking rates",
      icon: Clock,
      color: "text-purple-600"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-indigo-600">RentX</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">Owner Portal</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-green-600">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.businessName || 'Equipment Owner'}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name?.split(' ')[0]}! 
                  <Sparkles className="inline-block ml-2 h-6 w-6" />
                </h2>
                <p className="text-green-100 text-lg">Ready to grow your equipment rental business?</p>
              </div>
              <div className="hidden md:block">
                <TrendingUp className="h-24 w-24 text-green-200 opacity-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-0 shadow-md"
              onClick={() => handleQuickAction(action.title)}
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className={`${action.color} p-3 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Equipment CTA */}
        <Card className="mb-8 border-0 shadow-md bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-green-500 p-4 rounded-lg">
                  <Plus className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">Start Earning Today</h3>
                  <p className="text-gray-600">List your first piece of equipment and start generating income</p>
                </div>
              </div>
              <Button size="lg" className="bg-green-600 hover:bg-green-700" asChild>
                <Link to="/add-equipment">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Equipment
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Add Equipment Form */}
        {showAddEquipmentForm && (
          <Card className="mb-8 border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PlusCircle className="h-5 w-5 text-green-600" />
                <span>Add New Equipment</span>
              </CardTitle>
              <CardDescription>
                Fill in the details to list your equipment for rent
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitEquipment} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Equipment Name *
                    </label>
                    <Input
                      value={newEquipment.name}
                      onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})}
                      placeholder="e.g., CAT 320 Excavator"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={newEquipment.category}
                      onChange={(e) => setNewEquipment({...newEquipment, category: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-md"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Excavators">Excavators</option>
                      <option value="Cranes">Cranes</option>
                      <option value="Forklifts">Forklifts</option>
                      <option value="Concrete Mixers">Concrete Mixers</option>
                      <option value="Generators">Generators</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Daily Rate ($) *
                    </label>
                    <Input
                      type="number"
                      value={newEquipment.dailyRate}
                      onChange={(e) => setNewEquipment({...newEquipment, dailyRate: e.target.value})}
                      placeholder="250"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <Input
                      value={newEquipment.location}
                      onChange={(e) => setNewEquipment({...newEquipment, location: e.target.value})}
                      placeholder="City, State"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={newEquipment.description}
                    onChange={(e) => setNewEquipment({...newEquipment, description: e.target.value})}
                    placeholder="Describe your equipment, its condition, and any special features..."
                    className="w-full p-2 border border-gray-300 rounded-md h-24 resize-none"
                  />
                </div>
                <div className="flex space-x-4">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Equipment
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowAddEquipmentForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Equipment Overview */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <span>Equipment Overview ({equipmentList.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {equipmentList.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No equipment listed</h3>
                  <p className="text-gray-500 mb-4">Add your first piece of equipment to get started</p>
                  <Button variant="outline" onClick={handleAddEquipment}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Equipment
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {equipmentList.slice(0, 3).map((equipment) => (
                    <div key={equipment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{equipment.name}</h4>
                        <p className="text-sm text-gray-500">{equipment.category} • ${equipment.dailyRate}/day</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          {equipment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                  {equipmentList.length > 3 && (
                    <p className="text-sm text-gray-500 text-center">
                      +{equipmentList.length - 3} more items
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span>Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {equipmentList.length === 0 ? (
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No data available</h3>
                  <p className="text-gray-500 mb-4">Analytics will appear once you start receiving bookings</p>
                  <Button variant="outline" disabled>
                    <Eye className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{equipmentList.length}</div>
                      <div className="text-sm text-gray-500">Total Listings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        ${equipmentList.reduce((sum, eq) => sum + eq.dailyRate, 0)}
                      </div>
                      <div className="text-sm text-gray-500">Total Daily Value</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Available Equipment</span>
                      <span className="font-medium">{equipmentList.filter(eq => eq.status === 'available').length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(equipmentList.filter(eq => eq.status === 'available').length / equipmentList.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Business Tips */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              <span>Business Tips</span>
            </CardTitle>
            <CardDescription>
              Maximize your rental income with these proven strategies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {businessTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <tip.icon className={`h-6 w-6 ${tip.color} mt-1 flex-shrink-0`} />
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">{tip.title}</h4>
                    <p className="text-sm text-gray-600">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Getting Started Section */}
        <Card className="mt-8 border-0 shadow-md bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-8">
            <div className="text-center">
              <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Get Started?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of equipment owners who are earning passive income by renting out their idle equipment. 
                It's free to list and you only pay when you earn.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link to="/add-equipment">
                    <Plus className="h-4 w-4 mr-2" />
                    List Your First Equipment
                  </Link>
                </Button>
                <Button size="lg" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  Watch Tutorial
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
