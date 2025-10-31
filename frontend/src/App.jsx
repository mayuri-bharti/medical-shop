import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import VerifyOtp from './pages/VerifyOtp'
import Dashboard from './pages/Dashboard'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import OrderSuccess from './pages/OrderSuccess'
import Prescriptions from './pages/Prescriptions'
import Profile from './pages/Profile'
import AdminProducts from './pages/AdminProducts'
import AdminUsers from './pages/AdminUsers'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminOrders from './pages/AdminOrders'
import AdminLayout from './components/AdminLayout'
import AdminRoute from './components/AdminRoute'
import ProtectedRoute from './components/ProtectedRoute'
import RoleBasedRoute from './components/RoleBasedRoute'

function App() {
  return (
    <Routes>
      {/* Admin Routes (without main Layout) */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={
        <RoleBasedRoute allowedRoles={['ADMIN']}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </RoleBasedRoute>
      } />
      <Route path="/admin/users" element={
        <RoleBasedRoute allowedRoles={['ADMIN']}>
          <AdminLayout>
            <AdminUsers />
          </AdminLayout>
        </RoleBasedRoute>
      } />
      <Route path="/admin/products" element={
        <RoleBasedRoute allowedRoles={['ADMIN']}>
          <AdminLayout>
            <AdminProducts />
          </AdminLayout>
        </RoleBasedRoute>
      } />
      <Route path="/admin/orders" element={
        <RoleBasedRoute allowedRoles={['ADMIN']}>
          <AdminLayout>
            <AdminOrders />
          </AdminLayout>
        </RoleBasedRoute>
      } />

      {/* Regular Routes (with main Layout) */}
      <Route element={
        <Layout>
          <Outlet />
        </Layout>
      }>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify" element={<VerifyOtp />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:category" element={<ProductList />} />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />
        <Route path="/order-success" element={
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        } />
        <Route path="/prescriptions" element={
          <ProtectedRoute>
            <Prescriptions />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <RoleBasedRoute allowedRoles={['USER', 'ADMIN']}>
            <Profile />
          </RoleBasedRoute>
        } />
        <Route path="/user/dashboard" element={
          <RoleBasedRoute allowedRoles={['USER', 'ADMIN']}>
            <Profile />
          </RoleBasedRoute>
        } />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
