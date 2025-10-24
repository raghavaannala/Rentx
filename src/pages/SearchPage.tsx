import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, MapPin, Star, Truck, Wrench, Hammer, Zap, Calendar, DollarSign } from "lucide-react"
import { Link } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"

const equipmentData = [
  {
    id: 1,
    name: "Excavator CAT 320",
    category: "Heavy Machinery",
    price: 450,
    rating: 4.8,
    reviews: 24,
    location: "Downtown Warehouse",
    distance: "2.3 km",
    image: "/api/placeholder/300/200",
    features: ["GPS Tracking", "Fuel Monitor", "CCTV"],
    available: true
  },
  {
    id: 2,
    name: "Concrete Mixer",
    category: "Construction",
    price: 120,
    rating: 4.6,
    reviews: 18,
    location: "North Industrial",
    distance: "4.1 km",
    image: "/api/placeholder/300/200",
    features: ["GPS Tracking", "Usage Monitor"],
    available: true
  },
  {
    id: 3,
    name: "Power Drill Set",
    category: "Power Tools",
    price: 25,
    rating: 4.9,
    reviews: 45,
    location: "Central Store",
    distance: "1.8 km",
    image: "/api/placeholder/300/200",
    features: ["Usage Tracking", "Battery Monitor"],
    available: false
  },
  {
    id: 4,
    name: "Forklift Toyota",
    category: "Heavy Machinery",
    price: 380,
    rating: 4.7,
    reviews: 31,
    location: "East Depot",
    distance: "3.5 km",
    image: "/api/placeholder/300/200",
    features: ["GPS Tracking", "Load Monitor", "CCTV"],
    available: true
  },
  {
    id: 5,
    name: "Welding Machine",
    category: "Power Tools",
    price: 85,
    rating: 4.5,
    reviews: 22,
    location: "South Workshop",
    distance: "2.9 km",
    image: "/api/placeholder/300/200",
    features: ["Usage Monitor", "Temperature Sensor"],
    available: true
  },
  {
    id: 6,
    name: "Ladder Set",
    category: "Hand Tools",
    price: 15,
    rating: 4.4,
    reviews: 12,
    location: "West Store",
    distance: "1.2 km",
    image: "/api/placeholder/300/200",
    features: ["Usage Tracking"],
    available: true
  }
]

const categories = [
  { name: "All", icon: Search, count: 6 },
  { name: "Heavy Machinery", icon: Truck, count: 2 },
  { name: "Power Tools", icon: Wrench, count: 2 },
  { name: "Hand Tools", icon: Hammer, count: 1 },
  { name: "Electronics", icon: Zap, count: 0 },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("relevance")
  const [showAvailableOnly, setShowAvailableOnly] = useState(true)
  
  const { user } = useAuth()

  const filteredEquipment = useMemo(() => {
    let filtered = equipmentData.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
      const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1]
      const matchesAvailability = !showAvailableOnly || item.available
      
      return matchesSearch && matchesCategory && matchesPrice && matchesAvailability
    })

    // Sort the filtered results
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "distance":
        filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
        break
      default:
        // Keep original order for relevance
        break
    }

    return filtered
  }, [searchQuery, selectedCategory, priceRange, showAvailableOnly, sortBy])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-2xl font-bold text-indigo-600">
              RentX
            </Link>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-gray-700">
                      {user.name}
                    </span>
                  </div>
                  <Link to="/dashboard">
                    <Button variant="ghost">Dashboard</Button>
                  </Link>
                </>
              ) : (
                <Link to="/login">
                  <Button>Login</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for equipment..."
              className="pl-12 pr-4 py-3 text-lg rounded-full border-2 border-gray-200 focus:border-indigo-500"
            />
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="space-y-6">
              {/* Categories */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <button
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                          selectedCategory === category.name
                            ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center">
                          <Icon className="h-4 w-4 mr-3" />
                          <span>{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">({category.count})</span>
                      </button>
                    )
                  })}
                </CardContent>
              </Card>

              {/* Price Range */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Price Range (per day)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        className="w-20"
                      />
                      <span>-</span>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 500])}
                        className="w-20"
                      />
                    </div>
                    <div className="text-sm text-gray-600">
                      ${priceRange[0]} - ${priceRange[1]}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Availability</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 mr-2" defaultChecked />
                      <span>Available Now</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 mr-2" />
                      <span>Available This Week</span>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {filteredEquipment.length} Equipment Found
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {showAvailableOnly ? 'Showing available equipment only' : 'Showing all equipment'}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="rounded border-gray-300 mr-2"
                  />
                  Available only
                </label>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  <option value="relevance">Sort by: Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating: High to Low</option>
                  <option value="distance">Distance: Nearest</option>
                </select>
              </div>
            </div>

            {/* Equipment Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredEquipment.map((equipment) => (
                <Card key={equipment.id} className="hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                      <span className="text-gray-500">Equipment Image</span>
                    </div>
                    <div className="absolute top-2 right-2">
                      <Badge variant={equipment.available ? "success" : "destructive"}>
                        {equipment.available ? "Available" : "Unavailable"}
                      </Badge>
                    </div>
                    {equipment.rating >= 4.5 && (
                      <div className="absolute top-2 left-2">
                        <Badge variant="warning" className="bg-yellow-500">
                          ⭐ Top Rated
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{equipment.name}</CardTitle>
                        <CardDescription>{equipment.category}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-indigo-600">
                          ${equipment.price}
                        </div>
                        <div className="text-sm text-gray-500">per day</div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      {/* Rating */}
                      <div className="flex items-center">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm font-medium">{equipment.rating}</span>
                        </div>
                        <span className="ml-2 text-sm text-gray-500">
                          ({equipment.reviews} reviews)
                        </span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{equipment.location} • {equipment.distance}</span>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-1">
                        {equipment.features.map((feature, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2 pt-2">
                        <Link to={`/equipment/${equipment.id}`} className="flex-1">
                          <Button variant="outline" className="w-full">
                            View Details
                          </Button>
                        </Link>
                        {equipment.available && (
                          <Link to={`/book/${equipment.id}`} className="flex-1">
                            <Button className="w-full">
                              <Calendar className="h-4 w-4 mr-2" />
                              Book Now
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredEquipment.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  No equipment found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
