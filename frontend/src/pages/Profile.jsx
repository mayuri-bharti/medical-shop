import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { getCurrentUser, getAccessToken } from '../lib/api'
import { User, Phone, Mail, Edit, Save, X } from 'lucide-react'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user: authUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  
  // Check if user has token
  const accessToken = getAccessToken()
  const hasToken = !!(accessToken || authUser)
  
  // Fetch user data
  const { data: userData, isLoading, error } = useQuery(
    ['user', 'profile'],
    async () => {
      try {
        const response = await getCurrentUser()
        return response.data?.user || response.data || null
      } catch (error) {
        console.error('Failed to fetch user:', error)
        throw error
      }
    },
    {
      enabled: hasToken,
      retry: 1,
      staleTime: 30000 // Cache for 30 seconds
    }
  )

  // Use fetched data or fallback to auth context
  const user = userData || authUser || null
  
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  
  const queryClient = useQueryClient()

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || ''
      })
    }
  }, [user])

  const updateProfileMutation = useMutation(
    async (data) => {
      const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')
      const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'
      
      const response = await fetch(`${API_BASE}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      })
      
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update profile')
      }
      return result
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['user', 'profile'])
        toast.success('Profile updated successfully')
        setIsEditing(false)
      },
      onError: (error) => {
        toast.error(error.message || 'Failed to update profile')
      }
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfileMutation.mutate(formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || ''
    })
    setIsEditing(false)
  }

  // Loading state (only show if query is enabled and loading)
  if (hasToken && isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error && hasToken) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <p className="text-red-600 mb-4">Failed to load profile</p>
          <p className="text-sm text-gray-600 mb-4">{error.message || 'Please try again later'}</p>
          <button
            onClick={() => window.location.href = '/login'}
            className="px-4 py-2 bg-medical-600 text-white rounded-lg hover:bg-medical-700 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  // No user state (only if no token and no user)
  if (!hasToken && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <p className="text-gray-600 mb-4">Please login to view your profile</p>
          <button
            onClick={() => window.location.href = '/login'}
            className="px-4 py-2 bg-medical-600 text-white rounded-lg hover:bg-medical-700 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Edit size={16} />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleCancel}
              className="btn-secondary flex items-center space-x-2"
            >
              <X size={16} />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={updateProfileMutation.isLoading}
              className="btn-primary flex items-center space-x-2"
            >
              <Save size={16} />
              <span>{updateProfileMutation.isLoading ? 'Saving...' : 'Save'}</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  ) : (
                    <div className="flex items-center space-x-3 py-2">
                      <User size={20} className="text-gray-400" />
                      <span className="text-gray-900">{user?.name || 'Not provided'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="flex items-center space-x-3 py-2">
                    <Phone size={20} className="text-gray-400" />
                    <span className="text-gray-900">{user?.phone || 'Not provided'}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Phone number cannot be changed</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center space-x-3 py-2">
                    <Mail size={20} className="text-gray-400" />
                    <span className="text-gray-900">{user?.email || 'Not provided'}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3 py-2">
                <div className="flex items-center justify-center w-10 h-10 bg-medical-100 rounded-lg">
                  <User className="text-medical-600" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user?.role === 'ADMIN' 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-medical-100 text-medical-800'
                  }`}>
                    {user?.role || 'USER'}
                  </span>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Orders</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Prescriptions</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="font-semibold">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary">
                Change Password
              </button>
              <button className="w-full btn-secondary">
                Notification Settings
              </button>
              <button className="w-full text-red-600 hover:text-red-700 text-sm">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile




