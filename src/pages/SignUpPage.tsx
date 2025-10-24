import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Upload, CheckCircle, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useNotification } from "@/contexts/NotificationContext"

export default function SignUpPage() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  
  const { signup, loginWithGoogle } = useAuth()
  const { addNotification } = useNotification()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    idType: "",
    idNumber: "",
    idFile: null as File | null,
    role: (localStorage.getItem('selected_role') as 'owner' | 'customer') || "customer",
    businessName: "",
    businessDescription: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        idFile: e.target.files[0]
      })
    }
  }

  const validateStep1 = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }
    
    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    
    // For customers, only require basic info
    if (formData.role === 'customer') {
      if (!formData.password) {
        newErrors.password = "Password is required"
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters"
      }
      
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      }
    }
    
    // For owners, require additional info
    if (formData.role === 'owner') {
      if (!formData.phone) {
        newErrors.phone = "Phone number is required for business owners"
      }
      
      if (!formData.password) {
        newErrors.password = "Password is required"
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters"
      }
      
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      }
      
      if (!formData.businessName.trim()) {
        newErrors.businessName = "Business name is required"
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.idType) {
      newErrors.idType = "Please select an ID type"
    }
    
    if (!formData.idNumber) {
      newErrors.idNumber = "ID number is required"
    }
    
    if (!formData.idFile) {
      newErrors.idFile = "Please upload your ID document"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    
    // For customers, skip document verification (step 2) and go directly to step 3
    if (step === 1 && formData.role === 'customer') {
      handleCreateAccount()
      return
    }
    
    if (step < 3) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleGoogleSignup = async () => {
    setIsSubmitting(true)
    
    try {
      const success = await loginWithGoogle()
      
      if (success) {
        // Clear the selected role from localStorage
        localStorage.removeItem('selected_role')
        
        addNotification({
          type: 'success',
          title: 'Welcome!',
          message: `You have been successfully signed up with Google as a ${formData.role === 'customer' ? 'renter' : 'owner'}.`
        })
        navigate('/dashboard')
      } else {
        addNotification({
          type: 'error',
          title: 'Google signup failed',
          message: 'Unable to sign up with Google. Please try again.'
        })
      }
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Google signup error',
        message: 'Something went wrong with Google sign-up. Please try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCreateAccount = async () => {
    // Only validate step 2 for owners (customers skip step 2)
    if (formData.role === 'owner' && !validateStep2()) return
    
    setIsSubmitting(true)
    
    try {
      const success = await signup({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        idType: formData.idType,
        idNumber: formData.idNumber,
        role: formData.role,
        businessName: formData.businessName,
        businessDescription: formData.businessDescription
      })
      
      if (success) {
        setStep(3)
        // Clear the selected role from localStorage
        localStorage.removeItem('selected_role')
        
        addNotification({
          type: 'success',
          title: 'Account created!',
          message: `Welcome to RentX! Your ${formData.role === 'customer' ? 'renter' : 'owner'} account has been successfully created.`
        })
      } else {
        addNotification({
          type: 'error',
          title: 'Signup failed',
          message: 'Something went wrong. Please try again.'
        })
      }
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Signup error',
        message: 'An unexpected error occurred. Please try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Join RentX</h1>
          <p className="text-gray-600 mt-2">Create your account to start renting</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              1
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              2
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              3
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && "Basic Information"}
              {step === 2 && "Identity Verification"}
              {step === 3 && "Account Created!"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Enter your personal details"}
              {step === 2 && "Verify your identity with ID proof"}
              {step === 3 && "Your account has been successfully created"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 1 && (
              <>
                <div className="space-y-4">
                  {/* Role Selection - Pre-selected */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium">Account Type: {formData.role === 'customer' ? 'Equipment Renter' : 'Equipment Owner'}</label>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => navigate('/')}
                      >
                        Change Role
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.role === 'customer' 
                          ? 'border-indigo-500 bg-indigo-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="role"
                          value="customer"
                          checked={formData.role === 'customer'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">Rent Equipment</div>
                          <div className="text-sm text-gray-600">Browse and rent equipment from owners</div>
                        </div>
                      </label>
                      
                      <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.role === 'owner' 
                          ? 'border-indigo-500 bg-indigo-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <input
                          type="radio"
                          name="role"
                          value="owner"
                          checked={formData.role === 'owner'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">List My Equipment</div>
                          <div className="text-sm text-gray-600">Add equipment to rent out to customers</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className={errors.email ? "border-red-500 focus:border-red-500" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>
                  
                  {/* Phone number - only required for owners */}
                  {formData.role === 'owner' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number *</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your business phone number"
                        className={errors.phone ? "border-red-500 focus:border-red-500" : ""}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <Input
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Create a password"
                      className={errors.password ? "border-red-500 focus:border-red-500" : ""}
                    />
                    {errors.password && (
                      <p className="text-sm text-red-600">{errors.password}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Confirm Password</label>
                    <Input
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm your password"
                      className={errors.confirmPassword ? "border-red-500 focus:border-red-500" : ""}
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-600">{errors.confirmPassword}</p>
                    )}
                  </div>
                  
                  {/* Business Information for Owners */}
                  {formData.role === 'owner' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Business Name *</label>
                        <Input
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          placeholder="Enter your business name"
                          className={errors.businessName ? "border-red-500 focus:border-red-500" : ""}
                        />
                        {errors.businessName && (
                          <p className="text-sm text-red-600">{errors.businessName}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Business Description</label>
                        <textarea
                          name="businessDescription"
                          value={formData.businessDescription}
                          onChange={handleInputChange}
                          placeholder="Describe your business and equipment types"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          rows={3}
                        />
                      </div>
                    </>
                  )}
                  
                  <Button onClick={nextStep} className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        {formData.role === 'customer' ? 'Creating Account...' : 'Processing...'}
                      </>
                    ) : (
                      formData.role === 'customer' ? 'Create Account' : 'Continue to Verification'
                    )}
                  </Button>
                  
                  {/* Google Sign-In Option - Only for customers */}
                  {formData.role === 'customer' && (
                    <div className="mt-6">
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                      </div>

                      <Button 
                        type="button"
                        variant="outline" 
                        className="w-full mt-4" 
                        onClick={handleGoogleSignup}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                          </svg>
                        )}
                        Continue with Google
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ID Type</label>
                  <select
                    name="idType"
                    value={formData.idType}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select ID Type</option>
                    <option value="passport">Passport</option>
                    <option value="license">Driver's License</option>
                    <option value="national">National ID</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ID Number</label>
                  <Input
                    name="idNumber"
                    value={formData.idNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your ID number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Upload ID Document</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="id-upload"
                    />
                    <label htmlFor="id-upload" className="cursor-pointer">
                      <span className="text-indigo-600 hover:text-indigo-700">
                        Click to upload
                      </span>
                      <span className="text-gray-600"> or drag and drop</span>
                    </label>
                    <p className="text-sm text-gray-500 mt-2">
                      PNG, JPG, PDF up to 10MB
                    </p>
                    {formData.idFile && (
                      <p className="text-sm text-green-600 mt-2">
                        ✓ {formData.idFile.name}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button variant="outline" onClick={prevStep} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleCreateAccount} className="flex-1" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      'Verify & Create Account'
                    )}
                  </Button>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Welcome to RentX!
                </h3>
                <p className="text-gray-600 mb-6">
                  Your account has been created successfully. You can now start browsing and renting equipment.
                </p>
                <Button className="w-full" onClick={() => navigate('/dashboard')}>
                  Go to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
