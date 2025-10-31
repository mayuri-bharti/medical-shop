import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import { browseCategories, concernCards, products } from '../data/products'

const Home = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const productSuggestions = useMemo(() => {
    if (!searchTerm) return []
    return products
      .map((product) => product.name)
      .filter((name) => name.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [searchTerm])

  const trendingProducts = useMemo(() => products.slice(0, 8), [])

  const handleSearchSelect = (value) => {
    setSearchTerm(value)
    navigate(`/products?search=${encodeURIComponent(value)}`)
  }

  const handleAddToCart = (product) => {
    window.alert(`${product.name} added to cart!`)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 px-6 py-12 text-white shadow-xl">
        <div className="absolute -right-32 top-10 hidden h-64 w-64 rounded-full bg-white/10 blur-3xl lg:block" />
        <div className="absolute -left-16 bottom-0 hidden h-64 w-64 rounded-full bg-white/10 blur-3xl lg:block" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <p className="inline-flex rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em]">
              Wellness Forever Inspired
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Essential care for every family member, delivered within hours.
            </h1>
            <p className="max-w-2xl text-sm text-white/80 sm:text-base">
              Explore curated medicines, wellness must-haves, and everyday essentials from trusted brands. Tap a concern to see pharmacist-approved picks instantly.
            </p>

            <div className="max-w-xl pt-3">
              <SearchBar
                placeholder="Search health essentials, brands or concerns..."
                value={searchTerm}
                onChange={setSearchTerm}
                suggestions={productSuggestions}
                onSelect={handleSearchSelect}
              />
              <p className="mt-3 text-xs text-white/70">
                Popular: Liv.52, Volini Spray, Cerelac, Accu-Chek
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="hidden h-full rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur lg:flex lg:flex-col"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/85">Express Delivery Promise</h3>
            <div className="mt-4 grid flex-1 grid-cols-1 gap-4 text-sm text-white">
              <div className="rounded-2xl border border-white/30 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-white/60">01</p>
                <p className="mt-2 font-semibold">100% Genuine Medicines</p>
                <p className="mt-1 text-white/75">Direct tie-ups with trusted distributors so you always get sealed, authentic packs.</p>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-white/60">02</p>
                <p className="mt-2 font-semibold">Rapid 2-hour Delivery</p>
                <p className="mt-1 text-white/75">Live inventory across neighborhood stores enables lightning-fast fulfilment.</p>
              </div>
              <div className="rounded-2xl border border-white/30 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-white/60">03</p>
                <p className="mt-2 font-semibold">Experts On Call</p>
                <p className="mt-1 text-white/75">Need help? Pharmacists guide dosage, alternatives, and safe combinations.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Shop by Concern</h2>
            <p className="text-sm text-slate-500">Select a wellness goal to view curated pharmacist recommendations.</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {concernCards.map((concern, index) => (
            <motion.button
              key={concern.slug}
              type="button"
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/products/${concern.slug}`)}
              className="group flex items-center justify-between rounded-2xl border border-emerald-100 bg-white px-6 py-5 text-left shadow-sm transition hover:border-emerald-200 hover:shadow-lg"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500">Concern #{index + 1}</p>
                <p className="mt-2 text-base font-semibold text-slate-900">{concern.title}</p>
                <p className="mt-1 text-xs text-slate-500">Click to explore {concern.title.toLowerCase()} essentials</p>
              </div>
              <span aria-hidden className="text-3xl transition-transform duration-300 group-hover:scale-125">
                {concern.icon}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Browse by Category</h2>
            <p className="text-sm text-slate-500">Store shelves, online. Pick a department to dive into full assortments.</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {browseCategories.map((category) => (
            <motion.button
              key={category.slug}
              type="button"
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/products/${category.slug}`)}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-slate-50 shadow-md transition hover:shadow-xl"
            >
              <img
                src={category.image}
                alt={category.title}
                className="h-40 w-full object-cover opacity-90 transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white/90 p-4">
                <p className="text-sm font-semibold text-slate-900">{category.title}</p>
                <p className="text-xs text-slate-500">Tap to explore products</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Trending Today</h2>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="hidden rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 sm:inline-flex"
          >
            View all
          </button>
        </div>

        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </motion.div>
      </section>
    </main>
  )
}

export default Home

