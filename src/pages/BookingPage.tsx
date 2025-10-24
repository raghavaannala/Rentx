import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MapPin, Star, Shield, CreditCard, CheckCircle, ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    startDate: "",
    endDate: "",
    deliveryAddress: "",
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    termsAccepted: false
  })

  // Mock equipment data - in real app, fetch by ID
  const equipment = {
    id: 1,
    name: "Excavator CAT 320",
    category: "Heavy Machinery",
    price: 450,
    rating: 4.8,
    reviews: 24,
    location: "Downtown Warehouse",
    features: ["GPS Tracking", "Fuel Monitor", "CCTV"],
    description: "Professional grade excavator perfect for construction and excavation work. Equipped with advanced IoT sensors for real-time monitoring.",
    specifications: {
      "Operating Weight": "20,000 kg",
      "Engine Power": "122 kW",
      "Bucket Capacity": "1.0 m³",
      "Max Digging Depth": "6.5 m"
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setBookingData({
      ...bookingData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    })
  }

  const calculateTotal = () => {
    if (!bookingData.startDate || !bookingData.endDate) {
      return {
        days: 0,
        subtotal: 0,
        deliveryFee: 0,
        insurance: 0,
        tax: 0,
        total: 0
      }
    }
    
    const start = new Date(bookingData.startDate)
    const end = new Date(bookingData.endDate)
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    
    const subtotal = days * equipment.price
    const deliveryFee = 50
    const insurance = subtotal * 0.1
    const tax = (subtotal + deliveryFee + insurance) * 0.08
    
    return {
      days,
      subtotal,
      deliveryFee,
      insurance,
      tax,
      total: subtotal + deliveryFee + insurance + tax
    }
  }

  const pricing = calculateTotal()

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/search" className="inline-flex items-center text-indigo-600 hover:text-indigo-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Link>
            <Link to="/" className="text-2xl font-bold text-indigo-600">
              RentX
            </Link>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNum ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-16 h-1 ml-4 ${step > stepNum ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && "Select Dates"}
                  {step === 2 && "Delivery Details"}
                  {step === 3 && "Payment & Terms"}
                  {step === 4 && "Booking Confirmed"}
                </CardTitle>
                <CardDescription>
                  {step === 1 && "Choose your rental period"}
                  {step === 2 && "Where should we deliver the equipment?"}
                  {step === 3 && "Complete your booking"}
                  {step === 4 && "Your booking has been confirmed"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {step === 1 && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Start Date</label>
                        <Input
                          type="date"
                          name="startDate"
                          value={bookingData.startDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">End Date</label>
                        <Input
                          type="date"
                          name="endDate"
                          value={bookingData.endDate}
                          onChange={handleInputChange}
                          min={bookingData.startDate || new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>
                    
                    {pricing.days > 0 && (
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Rental Summary</h4>
                        <p className="text-blue-800">
                          {pricing.days} day{pricing.days > 1 ? 's' : ''} rental • ${equipment.price}/day
                        </p>
                        <p className="text-lg font-semibold text-blue-900 mt-2">
                          Subtotal: ${pricing.subtotal.toFixed(2)}
                        </p>
                      </div>
                    )}

                    <Button 
                      onClick={nextStep} 
                      className="w-full"
                      disabled={!bookingData.startDate || !bookingData.endDate}
                    >
                      Continue to Delivery
                    </Button>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Delivery Address</label>
                        <textarea
                          name="deliveryAddress"
                          value={bookingData.deliveryAddress}
                          onChange={(e) => handleInputChange(e as any)}
                          placeholder="Enter complete delivery address..."
                          className="w-full p-3 border border-gray-300 rounded-md resize-none"
                          rows={3}
                        />
                      </div>

                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <div className="flex items-start">
                          <Shield className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
                          <div>
                            <h4 className="font-medium text-yellow-900">Delivery Information</h4>
                            <ul className="text-sm text-yellow-800 mt-2 space-y-1">
                              <li>• Delivery within 24 hours of booking confirmation</li>
                              <li>• GPS tracking available during transport</li>
                              <li>• Delivery fee: $50 (included in total)</li>
                              <li>• Equipment setup assistance available</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <Button variant="outline" onClick={prevStep} className="flex-1">
                        Back
                      </Button>
                      <Button 
                        onClick={nextStep} 
                        className="flex-1"
                        disabled={!bookingData.deliveryAddress}
                      >
                        Continue to Payment
                      </Button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Payment Method</label>
                        <select
                          name="paymentMethod"
                          value={bookingData.paymentMethod}
                          onChange={handleInputChange}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        >
                          <option value="card">Credit/Debit Card</option>
                          <option value="bank">Bank Transfer</option>
                          <option value="wallet">Digital Wallet</option>
                        </select>
                      </div>

                      {bookingData.paymentMethod === 'card' && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Card Number</label>
                            <Input
                              name="cardNumber"
                              value={bookingData.cardNumber}
                              onChange={handleInputChange}
                              placeholder="1234 5678 9012 3456"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Expiry Date</label>
                              <Input
                                name="expiryDate"
                                value={bookingData.expiryDate}
                                onChange={handleInputChange}
                                placeholder="MM/YY"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">CVV</label>
                              <Input
                                name="cvv"
                                value={bookingData.cvv}
                                onChange={handleInputChange}
                                placeholder="123"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-3">Rental Terms & Conditions</h4>
                        <div className="text-sm text-gray-600 space-y-2 max-h-32 overflow-y-auto">
                          <p>• Equipment must be returned in the same condition as received</p>
                          <p>• Late return fees apply after the agreed return date</p>
                          <p>• Insurance coverage included for normal wear and tear</p>
                          <p>• Damage beyond normal use will incur additional charges</p>
                          <p>• Equipment is monitored via IoT sensors for safety and usage</p>
                          <p>• Cancellation allowed up to 24 hours before delivery</p>
                        </div>
                        <label className="flex items-center mt-4">
                          <input
                            type="checkbox"
                            name="termsAccepted"
                            checked={bookingData.termsAccepted}
                            onChange={handleInputChange}
                            className="rounded border-gray-300 mr-2"
                          />
                          <span className="text-sm">I agree to the terms and conditions</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <Button variant="outline" onClick={prevStep} className="flex-1">
                        Back
                      </Button>
                      <Button 
                        onClick={nextStep} 
                        className="flex-1"
                        disabled={!bookingData.termsAccepted}
                      >
                        <CreditCard className="h-4 w-4 mr-2" />
                        Confirm Booking
                      </Button>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      Booking Confirmed!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Your booking reference is <strong>#RX{Date.now().toString().slice(-6)}</strong>
                    </p>
                    
                    <div className="bg-green-50 p-4 rounded-lg mb-6 text-left">
                      <h4 className="font-medium text-green-900 mb-2">What's Next?</h4>
                      <ul className="text-sm text-green-800 space-y-1">
                        <li>• You'll receive a confirmation email shortly</li>
                        <li>• Equipment will be delivered within 24 hours</li>
                        <li>• Track delivery status in your dashboard</li>
                        <li>• IoT monitoring begins upon delivery</li>
                      </ul>
                    </div>

                    <div className="flex space-x-4">
                      <Link to="/dashboard" className="flex-1">
                        <Button variant="outline" className="w-full">
                          Go to Dashboard
                        </Button>
                      </Link>
                      <Link to="/search" className="flex-1">
                        <Button className="w-full">
                          Book More Equipment
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Equipment Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Equipment Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Equipment Image</span>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold">{equipment.name}</h3>
                    <p className="text-sm text-gray-600">{equipment.category}</p>
                    
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm">{equipment.rating}</span>
                      <span className="ml-1 text-sm text-gray-500">({equipment.reviews} reviews)</span>
                    </div>
                    
                    <div className="flex items-center mt-1 text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{equipment.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {equipment.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Breakdown */}
            {pricing.days > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Price Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Equipment ({pricing.days} days)</span>
                      <span>${pricing.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>${pricing.deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Insurance</span>
                      <span>${pricing.insurance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${pricing.tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${pricing.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
