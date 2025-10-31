import { ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product)
    } else {
      window.alert(`${product.name} added to cart!`)
    }
  }

  const showDiscount = product.mrp && product.mrp > product.price
  const discount = showDiscount
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition"
    >
      <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full object-contain transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {product.brand}
        </span>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 min-h-[3.2rem]">
          {product.name}
        </h3>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-slate-900">
            ₹{product.price.toLocaleString()}
          </span>
          {showDiscount && (
            <>
              <span className="text-xs font-medium text-slate-400 line-through">
                ₹{product.mrp.toLocaleString()}
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        <p className="mt-1 text-xs text-slate-500">Inclusive of all taxes</p>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-600">
          <span aria-hidden className="text-base">⏱️</span>
          Delivery within 2 hrs
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard

