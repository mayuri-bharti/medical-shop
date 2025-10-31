import { Navigate, useLocation } from 'react-router-dom'
import { getAccessToken } from '../lib/api'

const ProtectedRoute = ({ children }) => {
  const location = useLocation()
  const accessToken = getAccessToken()
  const userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'USER'

  if (!accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If user tries to access user routes but is admin, redirect to admin dashboard
  if (userRole === 'ADMIN' && location.pathname.startsWith('/user/')) {
    return <Navigate to="/admin/dashboard" replace />
  }

  // If user tries to access admin routes but is regular user, redirect to profile
  if (userRole === 'USER' && location.pathname.startsWith('/admin/')) {
    return <Navigate to="/profile" replace />
  }

  return children
}

export default ProtectedRoute
