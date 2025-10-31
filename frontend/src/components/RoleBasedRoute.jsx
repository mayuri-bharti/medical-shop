import { Navigate, useLocation } from 'react-router-dom'
import { getAccessToken } from '../lib/api'

const RoleBasedRoute = ({ children, allowedRoles = ['USER', 'ADMIN'] }) => {
  const location = useLocation()
  const token = getAccessToken()
  const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'USER'

  // Not logged in
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check if user role is allowed
  if (!allowedRoles.includes(userRole)) {
    // Redirect to appropriate dashboard based on role
    if (userRole === 'ADMIN') {
      return <Navigate to="/admin/dashboard" replace />
    } else {
      return <Navigate to="/profile" replace />
    }
  }

  return children
}

export default RoleBasedRoute



