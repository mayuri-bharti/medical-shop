import { Navigate } from 'react-router-dom'
import { getAccessToken } from '../lib/api'

const AdminRoute = ({ children }) => {
  const token = getAccessToken()
  const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'USER'
  const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true'

  // Check if user has admin access (either via admin login or JWT token with ADMIN role)
  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (userRole !== 'ADMIN' && !isAdminLoggedIn) {
    // Not an admin - redirect to their appropriate page
    return <Navigate to="/profile" replace />
  }

  return children
}

export default AdminRoute

