import React, { createContext, useContext, useState, useEffect } from 'react'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User as FirebaseUser
} from 'firebase/auth'
import { auth, googleProvider } from '@/lib/firebase'

interface User {
  id: string
  name: string
  email: string
  phone?: string
  isVerified: boolean
  avatar?: string
  provider?: string
  role: 'owner' | 'customer'
  businessName?: string // For owners
  businessDescription?: string // For owners
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  loginWithGoogle: () => Promise<boolean>
  signup: (userData: SignupData) => Promise<boolean>
  logout: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
  forceRefreshUser: () => void
}

interface SignupData {
  fullName: string
  email: string
  phone: string
  password: string
  idType: string
  idNumber: string
  role: 'owner' | 'customer'
  businessName?: string
  businessDescription?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Helper function to convert Firebase user to our User interface
  const convertFirebaseUser = (firebaseUser: FirebaseUser, additionalData?: Partial<User>): User => {
    // Check for role context from current login attempt
    const googleLoginRole = localStorage.getItem('google_login_role')
    const contextRole = localStorage.getItem('login_context_role')
    
    // Check localStorage for existing user data
    const storedUser = localStorage.getItem('rentx_user')
    const roleBackup = localStorage.getItem('rentx_role_backup')
    let existingRole: 'owner' | 'customer' | null = null
    let isExistingUser = false
    
    // First check the current stored user
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        // Only use existing role if it matches the same user ID
        if (parsed.id === firebaseUser.uid && parsed.role) {
          existingRole = parsed.role
          isExistingUser = true
          console.log('Found existing user with role:', existingRole)
        }
      } catch (error) {
        console.error('Error parsing stored user:', error)
      }
    }
    
    // If no current user data, check role backup from previous logout
    if (!isExistingUser && roleBackup) {
      try {
        const backup = JSON.parse(roleBackup)
        if (backup.userId === firebaseUser.uid && backup.role) {
          existingRole = backup.role
          isExistingUser = true
          console.log('Found role backup for user:', backup.role)
          // Clear the backup since we're using it
          localStorage.removeItem('rentx_role_backup')
        }
      } catch (error) {
        console.error('Error parsing role backup:', error)
      }
    }

    let finalRole: 'owner' | 'customer' = 'customer'
    
    // Priority: additionalData.role > existingRole (for returning users) > contextRole > googleLoginRole > default customer
    if (additionalData?.role) {
      finalRole = additionalData.role
      console.log('Using additional data role:', additionalData.role)
    } else if (isExistingUser && existingRole) {
      // For existing users, preserve their role unless there's explicit context to override
      if (contextRole && contextRole !== existingRole && (contextRole === 'owner' || contextRole === 'customer')) {
        console.log('Overriding existing role', existingRole, 'with context role:', contextRole)
        finalRole = contextRole
      } else {
        finalRole = existingRole
        console.log('Preserving existing user role:', existingRole)
      }
    } else if (contextRole === 'owner' || contextRole === 'customer') {
      finalRole = contextRole
      console.log('Using context role for new user:', contextRole)
    } else if (googleLoginRole === 'owner' || googleLoginRole === 'customer') {
      finalRole = googleLoginRole
      console.log('Using Google login role:', googleLoginRole)
    } else {
      console.log('Using default customer role')
    }
    
    console.log('Final role assigned for user', firebaseUser.uid, ':', finalRole)

    return {
      id: firebaseUser.uid,
      name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
      email: firebaseUser.email || '',
      phone: firebaseUser.phoneNumber || undefined,
      isVerified: firebaseUser.emailVerified,
      avatar: firebaseUser.photoURL || undefined,
      provider: firebaseUser.providerData[0]?.providerId || 'email',
      role: finalRole,
      businessName: additionalData?.businessName,
      businessDescription: additionalData?.businessDescription
    }
  }

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const userData = convertFirebaseUser(firebaseUser)
        console.log('Setting user data:', userData)
        console.log('Storing user in localStorage with role:', userData.role)
        setUser(userData)
        localStorage.setItem('rentx_user', JSON.stringify(userData))
        
        // Clean up temporary role storage after user is set - but delay it more
        setTimeout(() => {
          console.log('Cleaning up temporary role storage')
          localStorage.removeItem('google_login_role')
          localStorage.removeItem('login_context_role')
          localStorage.removeItem('google_login_needs_role')
        }, 500)
      } else {
        setUser(null)
        localStorage.removeItem('rentx_user')
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      console.log('Email login successful for user:', userCredential.user.uid)
      return true
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      await signInWithPopup(auth, googleProvider)
      
      // Check if this is a new user (no existing role data)
      const storedUser = localStorage.getItem('rentx_user')
      let hasExistingRole = false
      
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser)
          hasExistingRole = parsed.role && (parsed.role === 'owner' || parsed.role === 'customer')
        } catch (error) {
          console.error('Error parsing stored user:', error)
        }
      }
      
      // Check for role context from login page
      const contextRole = localStorage.getItem('login_context_role')
      
      // If no existing role, check if we have context role
      if (!hasExistingRole) {
        if (contextRole === 'owner' || contextRole === 'customer') {
          // Use the context role directly
          localStorage.setItem('google_login_role', contextRole)
          localStorage.removeItem('login_context_role') // Clean up
        } else {
          // Store a flag to indicate Google login needs role selection
          localStorage.setItem('google_login_needs_role', 'true')
        }
      }
      
      return true
    } catch (error) {
      console.error('Google login error:', error)
      return false
    }
  }

  const signup = async (userData: SignupData): Promise<boolean> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password)
      
      // Update the user's display name
      await updateProfile(userCredential.user, {
        displayName: userData.fullName
      })
      
      // Store additional user data in localStorage (in a real app, this would go to a database)
      const additionalUserData = {
        role: userData.role,
        businessName: userData.businessName,
        businessDescription: userData.businessDescription,
        phone: userData.phone
      }
      
      // Convert and store the complete user data
      const completeUserData = convertFirebaseUser(userCredential.user, additionalUserData)
      setUser(completeUserData)
      localStorage.setItem('rentx_user', JSON.stringify(completeUserData))
      
      return true
    } catch (error) {
      console.error('Signup error:', error)
      return false
    }
  }

  const logout = async () => {
    try {
      // Store the current user's role before logout to preserve it
      if (user) {
        const roleBackup = {
          userId: user.id,
          role: user.role,
          email: user.email
        }
        localStorage.setItem('rentx_role_backup', JSON.stringify(roleBackup))
        console.log('Backing up user role before logout:', roleBackup)
      }
      
      // Clear any temporary role context that might interfere with fresh login
      localStorage.removeItem('login_context_role')
      localStorage.removeItem('google_login_role')
      localStorage.removeItem('google_login_needs_role')
      
      await signOut(auth)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem('rentx_user', JSON.stringify(updatedUser))
    }
  }

  const forceRefreshUser = () => {
    if (auth.currentUser) {
      console.log('=== FORCE REFRESH DEBUG ===')
      console.log('Current localStorage items:')
      console.log('- login_context_role:', localStorage.getItem('login_context_role'))
      console.log('- google_login_role:', localStorage.getItem('google_login_role'))
      console.log('- rentx_user:', localStorage.getItem('rentx_user'))
      
      const userData = convertFirebaseUser(auth.currentUser)
      console.log('Force refreshing user data:', userData)
      setUser(userData)
      localStorage.setItem('rentx_user', JSON.stringify(userData))
      console.log('=== END FORCE REFRESH DEBUG ===')
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    loginWithGoogle,
    signup,
    logout,
    updateUser,
    forceRefreshUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
