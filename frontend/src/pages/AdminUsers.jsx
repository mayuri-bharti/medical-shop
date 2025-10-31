import { useState, useEffect } from 'react'
import { Search, User, Mail, Phone, Shield, Edit, Trash2, X, Save } from 'lucide-react'
import { getAccessToken } from '../lib/api'
import toast from 'react-hot-toast'

const AdminUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [editingUser, setEditingUser] = useState(null)
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    role: 'USER',
    isVerified: false
  })

  const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'
  
  // Get token from sessionStorage or localStorage
  const getToken = () => {
    return getAccessToken() || sessionStorage.getItem('accessToken') || localStorage.getItem('accessToken')
  }

  useEffect(() => {
    // Check if admin is logged in
    const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true'
    if (isAdminLoggedIn) {
      fetchUsers()
    } else {
      setLoading(false)
      toast.error('Please login as admin first')
    }
  }, [searchTerm, roleFilter])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const token = getToken()
      
      if (!token) {
        console.error('❌ No token found')
        toast.error('No authentication token found. Please login via regular login page first.')
        setLoading(false)
        return
      }

      console.log('🔑 Token found, fetching users...')

      const params = new URLSearchParams()
      if (searchTerm) params.append('search', searchTerm)
      if (roleFilter) params.append('role', roleFilter)
      
      const url = `${API_BASE}/admin/users?${params.toString()}`
      console.log('📡 Fetching from:', url)
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      console.log('📥 Response status:', response.status)

      const data = await response.json()
      console.log('📦 Response data:', data)

      if (!response.ok) {
        // If unauthorized, might need to get a token
        if (response.status === 401) {
          console.error('❌ 401 Unauthorized - Token invalid or expired')
          throw new Error('Authentication failed. Please login again via regular login.')
        }
        if (response.status === 403) {
          console.error('❌ 403 Forbidden - Not an admin user')
          throw new Error('Access denied. Your account must have ADMIN role. Make yourself admin first.')
        }
        throw new Error(data.message || 'Failed to fetch users')
      }

      if (data.success) {
        const userList = data.data?.users || data.data || []
        console.log('✅ Users fetched successfully:', userList.length, 'users')
        console.log('👥 Users data:', userList)
        setUsers(userList)
        setError(null) // Clear any previous errors
        
        if (userList.length === 0) {
          console.warn('⚠️ No users returned from API')
          toast.error('No users found in database')
        }
      } else {
        const errorMsg = data.message || 'Failed to fetch users'
        setError(errorMsg)
        throw new Error(errorMsg)
      }
    } catch (error) {
      console.error('❌ Failed to fetch users:', error)
      console.error('Error details:', {
        message: error.message,
        stack: error.stack
      })
      setError(error.message || 'Failed to load users')
      toast.error(error.message || 'Failed to load users')
      setUsers([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user._id)
    setEditForm({
      name: user.name || '',
      email: user.email || '',
      role: user.role || 'USER',
      isVerified: user.isVerified || false
    })
  }

  const handleSave = async (userId) => {
    try {
      const token = getToken()
      if (!token) {
        toast.error('No authentication token found')
        return
      }

      const response = await fetch(`${API_BASE}/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      })

      const data = await response.json()

      if (data.success) {
        toast.success('User updated successfully')
        setEditingUser(null)
        fetchUsers()
      } else {
        throw new Error(data.message || 'Failed to update user')
      }
    } catch (error) {
      console.error('Failed to update user:', error)
      toast.error(error.message || 'Failed to update user')
    }
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return
    }

    try {
      const token = getToken()
      if (!token) {
        toast.error('No authentication token found')
        return
      }

      const response = await fetch(`${API_BASE}/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (data.success) {
        toast.success('User deleted successfully')
        fetchUsers()
      } else {
        throw new Error(data.message || 'Failed to delete user')
      }
    } catch (error) {
      console.error('Failed to delete user:', error)
      toast.error(error.message || 'Failed to delete user')
    }
  }

  const handleCancel = () => {
    setEditingUser(null)
    setEditForm({
      name: '',
      email: '',
      role: 'USER',
      isVerified: false
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Manage all registered users</p>
          
          {/* Error Display */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <span className="text-red-600 text-xl">⚠️</span>
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-sm font-medium text-red-800">Error Loading Users</h3>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                  <div className="mt-3">
                    <button
                      onClick={fetchUsers}
                      className="text-sm text-red-800 hover:text-red-900 underline"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
              />
            </div>
            <div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-transparent"
              >
                <option value="">All Roles</option>
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <User className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 text-lg">No users found</p>
            <p className="text-gray-500 mt-2">
              {searchTerm || roleFilter 
                ? 'Try adjusting your search or filters' 
                : 'No users registered yet'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User Info
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-medical-100 flex items-center justify-center">
                            <User className="text-medical-600" size={20} />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {user.name || 'No name'}
                            </div>
                            <div className="text-sm text-gray-500">ID: {user._id.substring(0, 8)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <Phone size={16} className="mr-2 text-gray-400" />
                          {user.phone || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingUser === user._id ? (
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-medical-500"
                            placeholder="Enter email"
                          />
                        ) : (
                          <div className="flex items-center text-sm text-gray-900">
                            {user.email ? (
                              <>
                                <Mail size={16} className="mr-2 text-gray-400" />
                                {user.email}
                              </>
                            ) : (
                              <span className="text-gray-400">No email</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingUser === user._id ? (
                          <select
                            value={editForm.role}
                            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                            className="px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-medical-500"
                          >
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                        ) : (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.role === 'ADMIN'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            <Shield size={12} className="mr-1" />
                            {user.role || 'USER'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingUser === user._id ? (
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={editForm.isVerified}
                              onChange={(e) => setEditForm({ ...editForm, isVerified: e.target.checked })}
                              className="rounded border-gray-300 text-medical-600 focus:ring-medical-500"
                            />
                            <span className="ml-2 text-sm text-gray-700">Verified</span>
                          </label>
                        ) : (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.isVerified
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {user.isVerified ? 'Verified' : 'Not Verified'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {editingUser === user._id ? (
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleSave(user._id)}
                              className="text-green-600 hover:text-green-900"
                              title="Save"
                            >
                              <Save size={18} />
                            </button>
                            <button
                              onClick={handleCancel}
                              className="text-gray-600 hover:text-gray-900"
                              title="Cancel"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(user)}
                              className="text-medical-600 hover:text-medical-900"
                              title="Edit"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(user._id)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Stats Summary */}
        {!loading && users.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="text-sm text-gray-600">Total Users</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{users.length}</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="text-sm text-gray-600">Admins</div>
              <div className="text-2xl font-bold text-purple-600 mt-1">
                {users.filter(u => u.role === 'ADMIN').length}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="text-sm text-gray-600">Verified Users</div>
              <div className="text-2xl font-bold text-green-600 mt-1">
                {users.filter(u => u.isVerified).length}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminUsers

