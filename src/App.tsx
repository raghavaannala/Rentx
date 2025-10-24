import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import RoleSelectionPage from './pages/RoleSelectionPage'
import GoogleRoleSelectionPage from './pages/GoogleRoleSelectionPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import SearchPage from './pages/SearchPage'
import BookingPage from './pages/BookingPage'
import DashboardRouter from './pages/DashboardRouter'
import AddEquipmentPage from './pages/AddEquipmentPage'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/" element={<RoleSelectionPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/google-role-selection" element={
              <ProtectedRoute redirectTo="/login">
                <GoogleRoleSelectionPage />
              </ProtectedRoute>
            } />
            <Route path="/home" element={
              <ProtectedRoute redirectTo="/login">
                <HomePage />
              </ProtectedRoute>
            } />
            <Route path="/search" element={
              <ProtectedRoute redirectTo="/login">
                <SearchPage />
              </ProtectedRoute>
            } />
            <Route path="/book/:id" element={
              <ProtectedRoute redirectTo="/login">
                <BookingPage />
              </ProtectedRoute>
            } />
            <Route path="/equipment/:id" element={
              <ProtectedRoute redirectTo="/login">
                <BookingPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute redirectTo="/login">
                <DashboardRouter />
              </ProtectedRoute>
            } />
            <Route path="/add-equipment" element={
              <ProtectedRoute redirectTo="/login">
                <AddEquipmentPage />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App
