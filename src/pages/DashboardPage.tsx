import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  MapPin, 
  Truck, 
  Clock, 
  Battery, 
  Thermometer, 
  Fuel, 
  Activity,
  Star,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Eye
} from "lucide-react"
import { Link } from "react-router-dom"

const activeRentals = [
  {
    id: 1,
    name: "Excavator CAT 320",
    bookingRef: "RX123456",
    status: "active",
    startDate: "2024-10-20",
    endDate: "2024-10-25",
    location: "Construction Site A",
    iot: {
      gps: { lat: 40.7128, lng: -74.0060, status: "online" },
      fuel: { level: 75, status: "normal" },
      temperature: { value: 85, status: "normal" },
      battery: { level: 92, status: "good" },
      vibration: { level: "low", status: "normal" },
      lastUpdate: "2 minutes ago"
    },
    dailyRate: 450,
    totalCost: 2250
  },
  {
    id: 2,
    name: "Concrete Mixer",
    bookingRef: "RX123457",
    status: "delivering",
    startDate: "2024-10-23",
    endDate: "2024-10-26",
    location: "En route to Site B",
    iot: {
      gps: { lat: 40.7589, lng: -73.9851, status: "online" },
      fuel: { level: 88, status: "normal" },
      temperature: { value: 72, status: "normal" },
      battery: { level: 95, status: "good" },
      vibration: { level: "medium", status: "normal" },
      lastUpdate: "1 minute ago"
    },
    dailyRate: 120,
    totalCost: 480
  }
]

const recentBookings = [
  {
    id: 3,
    name: "Power Drill Set",
    bookingRef: "RX123455",
    status: "completed",
    startDate: "2024-10-15",
    endDate: "2024-10-18",
    rating: 5,
    totalCost: 75
  },
  {
    id: 4,
    name: "Welding Machine",
    bookingRef: "RX123454",
    status: "completed",
    startDate: "2024-10-10",
    endDate: "2024-10-12",
    rating: 4,
    totalCost: 170
  }
]

export default function DashboardPage() {
  const [selectedRental, setSelectedRental] = useState(activeRentals[0])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'delivering': return 'text-blue-600 bg-blue-100'
      case 'completed': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'delivering': return <Truck className="h-4 w-4" />
      case 'completed': return <CheckCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getIoTStatusColor = (status: string) => {
    switch (status) {
      case 'online': case 'normal': case 'good': return 'text-green-600'
      case 'warning': return 'text-yellow-600'
      case 'error': case 'offline': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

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
              <Link to="/search">
                <Button variant="ghost">Browse Equipment</Button>
              </Link>
              <Button variant="ghost">Profile</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Monitor your equipment rentals and track real-time status</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Active Rentals</p>
                  <p className="text-2xl font-semibold">{activeRentals.filter(r => r.status === 'active').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-semibold">{recentBookings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Truck className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">In Transit</p>
                  <p className="text-2xl font-semibold">{activeRentals.filter(r => r.status === 'delivering').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Star className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Avg Rating</p>
                  <p className="text-2xl font-semibold">4.8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Rentals */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Rentals</CardTitle>
                <CardDescription>Real-time monitoring of your rented equipment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeRentals.map((rental) => (
                    <div
                      key={rental.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedRental.id === rental.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedRental(rental)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold">{rental.name}</h3>
                          <p className="text-sm text-gray-600">Ref: {rental.bookingRef}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(rental.status)}`}>
                          {getStatusIcon(rental.status)}
                          <span className="ml-1 capitalize">{rental.status}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Period</p>
                          <p className="font-medium">{rental.startDate} to {rental.endDate}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Location</p>
                          <p className="font-medium">{rental.location}</p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className={`flex items-center ${getIoTStatusColor(rental.iot.gps.status)}`}>
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>GPS</span>
                          </div>
                          <div className={`flex items-center ${getIoTStatusColor(rental.iot.fuel.status)}`}>
                            <Fuel className="h-4 w-4 mr-1" />
                            <span>{rental.iot.fuel.level}%</span>
                          </div>
                          <div className={`flex items-center ${getIoTStatusColor(rental.iot.temperature.status)}`}>
                            <Thermometer className="h-4 w-4 mr-1" />
                            <span>{rental.iot.temperature.value}°F</span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* IoT Monitoring Detail */}
            <Card>
              <CardHeader>
                <CardTitle>Real-time Monitoring: {selectedRental.name}</CardTitle>
                <CardDescription>
                  Live IoT data • Last updated: {selectedRental.iot.lastUpdate}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* GPS Location */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                        GPS Location
                      </h4>
                      <span className={`text-sm ${getIoTStatusColor(selectedRental.iot.gps.status)}`}>
                        {selectedRental.iot.gps.status}
                      </span>
                    </div>
                    <div className="h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500">Interactive Map</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Lat: {selectedRental.iot.gps.lat}, Lng: {selectedRental.iot.gps.lng}
                    </p>
                  </div>

                  {/* Sensor Data */}
                  <div className="space-y-4">
                    <h4 className="font-medium">Sensor Readings</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <Fuel className="h-4 w-4 mr-2 text-green-600" />
                          <span className="text-sm">Fuel Level</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">{selectedRental.iot.fuel.level}%</span>
                          <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                            <div 
                              className="h-2 bg-green-500 rounded-full" 
                              style={{ width: `${selectedRental.iot.fuel.level}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <Thermometer className="h-4 w-4 mr-2 text-orange-600" />
                          <span className="text-sm">Temperature</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">{selectedRental.iot.temperature.value}°F</span>
                          <p className="text-xs text-gray-500">Normal range</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <Battery className="h-4 w-4 mr-2 text-blue-600" />
                          <span className="text-sm">Battery</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">{selectedRental.iot.battery.level}%</span>
                          <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                            <div 
                              className="h-2 bg-blue-500 rounded-full" 
                              style={{ width: `${selectedRental.iot.battery.level}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <Activity className="h-4 w-4 mr-2 text-purple-600" />
                          <span className="text-sm">Vibration</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium capitalize">{selectedRental.iot.vibration.level}</span>
                          <p className="text-xs text-gray-500">Within limits</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/search">
                  <Button className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book New Equipment
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Truck className="h-4 w-4 mr-2" />
                  Track Delivery
                </Button>
                <Button variant="outline" className="w-full">
                  <Star className="h-4 w-4 mr-2" />
                  Rate & Review
                </Button>
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{booking.name}</h4>
                          <p className="text-xs text-gray-600">Ref: {booking.bookingRef}</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-xs ml-1">{booking.rating}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600">
                        <p>{booking.startDate} to {booking.endDate}</p>
                        <p className="font-medium text-gray-900 mt-1">${booking.totalCost}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
                  Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Reminder:</strong> Excavator CAT 320 return due in 2 days
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Update:</strong> Concrete Mixer delivery scheduled for today 2-4 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
