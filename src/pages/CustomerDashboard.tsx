import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Calendar, 
  MapPin, 
  Star, 
  Package,
  Settings,
  LogOut,
  Plus,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  Heart,
  Filter,
  Compass,
  Bookmark
} from "lucide-react"
import { Link } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { useNotification } from "@/contexts/NotificationContext"

export default function CustomerDashboard() {
  const { user, logout } = useAuth()
  const { addNotification } = useNotification()
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [savedItems, setSavedItems] = useState<string[]>([])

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

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Add to recent searches
      const newSearches = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5)
      setRecentSearches(newSearches)
      localStorage.setItem('recent_searches', JSON.stringify(newSearches))
      
      addNotification({
        type: 'success',
        title: 'Search Started',
        message: `Searching for "${searchQuery}"...`
      })
      
      // In a real app, this would navigate to search results
      console.log('Searching for:', searchQuery)
    }
  }

  const handleQuickAction = (action: string) => {
    addNotification({
      type: 'info',
      title: 'Feature Coming Soon',
      message: `${action} functionality will be available soon!`
    })
  }

  const handleCategoryClick = (category: string) => {
    setSearchQuery(category)
    handleSearch()
  }

  // Load recent searches on component mount
  React.useEffect(() => {
    const saved = localStorage.getItem('recent_searches')
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading recent searches:', error)
      }
    }
  }, [])

  const quickActions = [
    {
      title: "Find Equipment",
      description: "Browse thousands of equipment options",
      icon: Search,
      color: "bg-blue-500",
      action: "/search"
    },
    {
      title: "My Bookings",
      description: "View your rental history",
      icon: Calendar,
      color: "bg-green-500",
      action: "#bookings"
    },
    {
      title: "Saved Items",
      description: "Your wishlist and favorites",
      icon: Heart,
      color: "bg-pink-500",
      action: "#saved"
    },
    {
      title: "Nearby Equipment",
      description: "Find equipment close to you",
      icon: MapPin,
      color: "bg-purple-500",
      action: "#nearby"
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
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">Customer Portal</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">Equipment Renter</p>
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
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name?.split(' ')[0]}! 
                  <Sparkles className="inline-block ml-2 h-6 w-6" />
                </h2>
                <p className="text-blue-100 text-lg">Ready to find the perfect equipment for your next project?</p>
              </div>
              <div className="hidden md:block">
                <Zap className="h-24 w-24 text-blue-200 opacity-50" />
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
                    <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search Section */}
        <Card className="mb-8 border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5 text-indigo-600" />
              <span>Find Equipment</span>
            </CardTitle>
            <CardDescription>
              Search from thousands of available equipment options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <div className="flex-1">
                <Input
                  placeholder="What equipment do you need? (e.g., excavator, crane, forklift)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="h-12 text-lg"
                />
              </div>
              <Button 
                size="lg" 
                className="px-8 bg-indigo-600 hover:bg-indigo-700"
                onClick={handleSearch}
                disabled={!searchQuery.trim()}
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
            
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Recent searches:</p>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setSearchQuery(search)
                        handleSearch()
                      }}
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {search}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Category Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              <p className="text-sm text-gray-600 w-full mb-2">Popular categories:</p>
              {["Excavators", "Cranes", "Forklifts", "Concrete Mixers", "Generators"].map((category) => (
                <Badge 
                  key={category} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-indigo-100 transition-colors"
                  onClick={() => handleCategoryClick(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Empty State Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No recent activity</h3>
                <p className="text-gray-500 mb-4">Start browsing equipment to see your activity here</p>
                <Button variant="outline" asChild>
                  <Link to="/search">
                    <Plus className="h-4 w-4 mr-2" />
                    Browse Equipment
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Saved Items */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bookmark className="h-5 w-5 text-pink-600" />
                <span>Saved Items</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No saved items</h3>
                <p className="text-gray-500 mb-4">Save equipment you're interested in for quick access</p>
                <Button variant="outline" asChild>
                  <Link to="/search">
                    <Search className="h-4 w-4 mr-2" />
                    Start Exploring
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 border-0 shadow-md bg-gradient-to-r from-green-50 to-blue-50">
          <CardContent className="p-8">
            <div className="flex items-start space-x-4">
              <div className="bg-green-500 p-3 rounded-lg">
                <Compass className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Getting Started Tips</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Use filters to find equipment that matches your project needs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Check equipment ratings and reviews before booking</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Save items to your wishlist for easy comparison</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
