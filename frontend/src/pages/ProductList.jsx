import { useEffect, useMemo, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import FilterSidebar from '../components/FilterSidebar'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import {
  products,
  concernCards,
  browseCategories,
  categorySections as categorySectionsMap,
  brandList
} from '../data/products'

const sortOptions = [
  { label: 'Relevance', value: 'relevance' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' }
]

const mapEntriesToSections = (map) =>
  Array.from(map.entries()).map(([title, set]) => ({
    title,
    items: Array.from(set).sort()
  }))

const ProductList = () => {
  const { category: categoryParam } = useParams()
  const location = useLocation()

  const query = useMemo(() => new URLSearchParams(location.search), [location.search])
  const initialSearch = query.get('search') || ''

  const [searchTerm, setSearchTerm] = useState(initialSearch)
  const [categoryQuery, setCategoryQuery] = useState('')
  const [selectedSubCategories, setSelectedSubCategories] = useState(() => new Set())
  const [brandQuery, setBrandQuery] = useState('')
  const [selectedBrands, setSelectedBrands] = useState(() => new Set())
  const [sortBy, setSortBy] = useState('relevance')

  const decodedSlug = categoryParam ? decodeURIComponent(categoryParam) : ''
  const activeConcern = concernCards.find((concern) => concern.slug === decodedSlug)
  const activeCategory = browseCategories.find((category) => category.slug === decodedSlug)

  useEffect(() => {
    setSearchTerm(initialSearch)
  }, [initialSearch])

  useEffect(() => {
    setCategoryQuery('')
    setBrandQuery('')
    setSelectedSubCategories(new Set())
    setSelectedBrands(new Set())
  }, [decodedSlug])

  const sections = useMemo(() => mapEntriesToSections(categorySectionsMap), [])

  const pageTitle = activeConcern?.title || activeCategory?.title || 'All Products'

  const productSuggestions = useMemo(() => {
    if (!searchTerm) return []
    return products
      .map((product) => product.name)
      .filter((name) => name.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [searchTerm])

  const filteredProducts = useMemo(() => {
    const subCategoryFilters = Array.from(selectedSubCategories)
    const brandFilters = Array.from(selectedBrands)
    const slug = decodedSlug

    let filtered = products.filter((product) => {
      const matchesConcern = activeConcern
        ? product.concernSlugs.includes(slug)
        : true
      const matchesCategory = activeCategory
        ? product.categorySlug === slug
        : true
      const matchesSubCategory = subCategoryFilters.length > 0
        ? subCategoryFilters.includes(product.subCategory)
        : true
      const matchesBrand = brandFilters.length > 0
        ? brandFilters.includes(product.brand)
        : true
      const matchesSearch = searchTerm
        ? product.name.toLowerCase().includes(searchTerm.toLowerCase())
        : true

      return matchesConcern && matchesCategory && matchesSubCategory && matchesBrand && matchesSearch
    })

    if (sortBy === 'price-asc') {
      filtered = [...filtered].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      filtered = [...filtered].sort((a, b) => b.price - a.price)
    }

    return filtered
  }, [decodedSlug, activeConcern, activeCategory, selectedSubCategories, selectedBrands, searchTerm, sortBy])

  const handleToggleSubCategory = (item) => {
    setSelectedSubCategories((prev) => {
      const next = new Set(prev)
      if (next.has(item)) {
        next.delete(item)
      } else {
        next.add(item)
      }
      return next
    })
  }

  const handleToggleBrand = (brand) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev)
      if (next.has(brand)) {
        next.delete(brand)
      } else {
        next.add(brand)
      }
      return next
    })
  }

  const handleAddToCart = (product) => {
    window.alert(`${product.name} added to cart!`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
            {activeConcern ? 'Concern Collection' : activeCategory ? 'Top Category' : 'All Departments'}
          </p>
          <h1 className="text-3xl font-bold text-slate-900">{pageTitle}</h1>
          <p className="text-sm text-slate-500">
            {filteredProducts.length} products curated for your daily health needs
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <SearchBar
            placeholder="Search products"
            value={searchTerm}
            onChange={setSearchTerm}
            suggestions={productSuggestions}
            onSelect={(value) => setSearchTerm(value)}
            className="sm:max-w-xs"
          />
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Sort By</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterSidebar
          sections={sections}
          categoryQuery={categoryQuery}
          onCategoryQueryChange={setCategoryQuery}
          selectedSubCategories={selectedSubCategories}
          onToggleSubCategory={handleToggleSubCategory}
          brandQuery={brandQuery}
          onBrandQueryChange={setBrandQuery}
          brands={brandList}
          selectedBrands={selectedBrands}
          onToggleBrand={handleToggleBrand}
        />

        <div>
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm"
            >
              <p className="text-lg font-semibold text-slate-700">No products found</p>
              <p className="mt-2 text-sm text-slate-500">Try adjusting filters or search terms to discover other essentials.</p>
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductList

