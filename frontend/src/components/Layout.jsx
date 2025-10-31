import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu,
  X,
  ShoppingCart,
  User,
  LogOut,
  ChevronDown,
  Package,
  FileText,
  Home
} from 'lucide-react'
import { getAccessToken, getCurrentUser, removeAccessToken } from '../lib/api'
import { browseCategories } from '../data/products'

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const dropdownRef = useRef(null)

  useEffect(() => {
    const checkAuth = async () => {
      const token = getAccessToken()
      setIsAuthenticated(!!token)
      
      if (token) {
        try {
          const userData = await getCurrentUser()
          setUser(userData.data?.user)
        } catch (error) {
          setIsAuthenticated(false)
          setUser(null)
        }
      }
    }

    checkAuth()
  }, [location])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoryOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLogout = () => {
    removeAccessToken()
    localStorage.removeItem('userRole')
    localStorage.removeItem('userInfo')
    sessionStorage.removeItem('userRole')
    sessionStorage.removeItem('adminLoggedIn')
    sessionStorage.removeItem('adminEmail')
    setIsAuthenticated(false)
    setUser(null)
    navigate('/login')
  }

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Shop', href: '/products', icon: Package },
    ...(isAuthenticated ? [{ name: 'Orders', href: '/orders', icon: FileText }] : [])
  ]

  const isActive = (path) => location.pathname === path

  // Don't show navigation on login/verify pages
  const hideNav = location.pathname === '/login' || location.pathname === '/verify'

  if (hideNav) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-lg font-semibold text-white shadow-md">
              H+
            </span>
            <div>
              <p className="text-base font-semibold text-slate-900">Health+</p>
              <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">OurHealth Store</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <div
              className="relative"
              onMouseEnter={() => setIsCategoryOpen(true)}
              onMouseLeave={() => setIsCategoryOpen(false)}
              ref={dropdownRef}
            >
              <button
                type="button"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
              >
                <span>Categories</span>
                <ChevronDown size={16} />
              </button>

              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-14 w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl"
                  >
                    <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Browse</p>
                    <div className="grid grid-cols-1 gap-2">
                      {browseCategories.map((category) => (
                        <button
                          key={category.slug}
                          type="button"
                          onClick={() => {
                            navigate(`/products/${category.slug}`)
                            setIsCategoryOpen(false)
                          }}
                          className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-600"
                        >
                          <span className="h-10 w-10 overflow-hidden rounded-xl bg-slate-100">
                            <img
                              src={category.image}
                              alt={category.title}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          </span>
                          {category.title}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav className="flex items-center gap-4">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive(item.href)
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon size={16} />
                    {item.name}
                  </Link>
                )
              })}
              {isAuthenticated && (
                <Link
                  to="/prescriptions"
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive('/prescriptions')
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <FileText size={16} />
                  Prescriptions
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/cart"
                  className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
                >
                  <ShoppingCart size={18} />
                  Cart
                </Link>
                <Link
                  to="/profile"
                  className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
                >
                  <User size={18} />
                  <span>{user?.name || 'Account'}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  type="button"
                  className="hidden sm:flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-emerald-500 hover:text-emerald-600 lg:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="lg:hidden border-t border-slate-200 bg-white"
            >
              <div className="space-y-2 px-4 py-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-3 text-left text-sm font-semibold text-slate-700"
                  onClick={() => setIsCategoryOpen((prev) => !prev)}
                >
                  <span>Browse Categories</span>
                  <ChevronDown size={16} className={`${isCategoryOpen ? 'rotate-180' : ''} transition`} />
                </button>
                <AnimatePresence initial={false}>
                  {isCategoryOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden rounded-2xl border border-slate-200"
                    >
                      <div className="grid grid-cols-1">
                        {browseCategories.map((category) => (
                          <button
                            key={category.slug}
                            type="button"
                            onClick={() => {
                              navigate(`/products/${category.slug}`)
                              setIsMenuOpen(false)
                              setIsCategoryOpen(false)
                            }}
                            className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 text-left text-sm text-slate-600 last:border-0 hover:bg-emerald-50"
                          >
                            <span className="h-9 w-9 overflow-hidden rounded-xl bg-slate-100">
                              <img src={category.image} alt={category.title} className="h-full w-full object-cover" loading="lazy" />
                            </span>
                            {category.title}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {navigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        isActive(item.href) ? 'bg-emerald-50 text-emerald-600' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon size={18} />
                      {item.name}
                    </Link>
                  )
                })}

                {isAuthenticated ? (
                  <>
                    <Link
                      to="/cart"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <ShoppingCart size={18} />
                      Cart
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <User size={18} />
                      Profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        handleLogout()
                        setIsMenuOpen(false)
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>{children}</main>

      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500">&copy; {new Date().getFullYear()} MediWell. Inspired by Wellness Forever.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
