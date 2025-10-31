import { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import { Users, Package, ShoppingCart, DollarSign, TrendingUp, TrendingDown } from 'lucide-react'
import { getAccessToken } from '../lib/api'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'
  const token = getAccessToken()

  // Fetch dashboard stats
  const { data: stats, isLoading } = useQuery(
    'admin-dashboard-stats',
    async () => {
      try {
        const [usersRes, productsRes, ordersRes] = await Promise.all([
          fetch(`${API_BASE}/admin/users?limit=1000`, {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch(`${API_BASE}/admin/products`, {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch(`${API_BASE}/admin/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ])

        const usersData = await usersRes.json()
        const productsData = await productsRes.json()
        const ordersData = await ordersRes.json()

        const users = usersData.success ? usersData.data.users || [] : []
        const products = productsData.success ? productsData.data.products || [] : []
        const orders = ordersData.success ? ordersData.data.orders || [] : []

        // Calculate totals
        const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0)
        const pendingOrders = orders.filter(o => o.status === 'PENDING').length
        const confirmedOrders = orders.filter(o => o.status === 'CONFIRMED').length
        const lowStockProducts = products.filter(p => p.stock <= 10).length

        return {
          totalUsers: users.length,
          totalProducts: products.length,
          totalOrders: orders.length,
          totalRevenue,
          pendingOrders,
          confirmedOrders,
          lowStockProducts
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error)
        return {
          totalUsers: 0,
          totalProducts: 0,
          totalOrders: 0,
          totalRevenue: 0,
          pendingOrders: 0,
          confirmedOrders: 0,
          lowStockProducts: 0
        }
      }
    },
    {
      enabled: !!token,
      refetchOnWindowFocus: false,
      retry: 1
    }
  )

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      link: '/admin/users'
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: Package,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      link: '/admin/products',
      subtitle: `${stats?.lowStockProducts || 0} low stock`
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: ShoppingCart,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      link: '/admin/orders',
      subtitle: `${stats?.pendingOrders || 0} pending`
    },
    {
      title: 'Total Revenue',
      value: `₹${(stats?.totalRevenue || 0).toLocaleString('en-IN')}`,
      icon: DollarSign,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      subtitle: `${stats?.confirmedOrders || 0} confirmed`
    }
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your Medical Shop</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          const isLink = stat.link
          const CardContent = () => (
            <div className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${stat.color} hover:shadow-lg transition-shadow`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  {stat.subtitle && (
                    <p className={`text-xs mt-2 ${stat.textColor}`}>{stat.subtitle}</p>
                  )}
                </div>
                <div className={`${stat.bgColor} rounded-lg p-3`}>
                  <Icon className={stat.textColor} size={24} />
                </div>
              </div>
            </div>
          )

          return isLink ? (
            <Link key={index} to={stat.link} className="block">
              <CardContent />
            </Link>
          ) : (
            <CardContent key={index} />
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/products?action=add"
            className="flex items-center space-x-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-medical-500 hover:bg-medical-50 transition-colors"
          >
            <Package className="text-medical-600" size={24} />
            <div>
              <p className="font-medium text-gray-900">Add Product</p>
              <p className="text-sm text-gray-500">Create new product</p>
            </div>
          </Link>
          <Link
            to="/admin/orders?status=PENDING"
            className="flex items-center space-x-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-medical-500 hover:bg-medical-50 transition-colors"
          >
            <ShoppingCart className="text-medical-600" size={24} />
            <div>
              <p className="font-medium text-gray-900">View Pending Orders</p>
              <p className="text-sm text-gray-500">{stats?.pendingOrders || 0} orders</p>
            </div>
          </Link>
          <Link
            to="/admin/users"
            className="flex items-center space-x-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-medical-500 hover:bg-medical-50 transition-colors"
          >
            <Users className="text-medical-600" size={24} />
            <div>
              <p className="font-medium text-gray-900">Manage Users</p>
              <p className="text-sm text-gray-500">View all users</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Status</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Products Status</p>
              <p className="text-sm text-gray-500">Active inventory</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600">{stats?.totalProducts || 0}</p>
              <p className="text-xs text-red-600">{stats?.lowStockProducts || 0} low stock</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Orders Status</p>
              <p className="text-sm text-gray-500">Current order status</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-purple-600">{stats?.totalOrders || 0}</p>
              <p className="text-xs text-orange-600">{stats?.pendingOrders || 0} pending</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard



