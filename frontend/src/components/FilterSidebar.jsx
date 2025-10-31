import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const FilterSidebar = ({
  sections,
  categoryQuery,
  onCategoryQueryChange,
  selectedSubCategories,
  onToggleSubCategory,
  brandQuery,
  onBrandQueryChange,
  brands,
  selectedBrands,
  onToggleBrand
}) => {
  const [expanded, setExpanded] = useState(() => new Set(sections.map((section) => section.title)))

  const handleToggleSection = (title) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }

  const filteredSections = useMemo(() => {
    const search = categoryQuery.trim().toLowerCase()
    return sections
      .map((section) => {
        const titleMatches = section.title.toLowerCase().includes(search)
        const items = titleMatches
          ? section.items
          : section.items.filter((item) => item.toLowerCase().includes(search))

        return {
          ...section,
          items,
          titleMatches
        }
      })
      .filter((section) => section.titleMatches || section.items.length > 0)
  }, [sections, categoryQuery])

  const filteredBrands = useMemo(() => {
    const search = brandQuery.trim().toLowerCase()
    return brands.filter((brand) => brand.toLowerCase().includes(search))
  }, [brands, brandQuery])

  return (
    <aside className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-lg">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Search Categories</h3>
        <div className="relative mt-3">
          <input
            value={categoryQuery}
            onChange={(event) => onCategoryQueryChange(event.target.value)}
            placeholder="Search Categories"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 pl-11 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            type="search"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
        </div>

        <div className="mt-4 space-y-3">
          {filteredSections.map((section) => {
            const isOpen = expanded.has(section.title)
            return (
              <div key={section.title} className="rounded-2xl border border-slate-200 bg-white/90">
                <button
                  type="button"
                  onClick={() => handleToggleSection(section.title)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-700"
                >
                  {section.title}
                  <span aria-hidden>{isOpen ? '−' : '+'}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && section.items.length > 0 && (
                    <motion.ul
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-100"
                    >
                      {section.items.map((item) => {
                        const checked = selectedSubCategories.has(item)
                        return (
                          <li key={item}>
                            <label className="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm text-slate-600 transition hover:bg-emerald-50">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleSubCategory(item)}
                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                              />
                              <span className="line-clamp-1">{item}</span>
                            </label>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Search Brands</h3>
        <div className="relative mt-3">
          <input
            value={brandQuery}
            onChange={(event) => onBrandQueryChange(event.target.value)}
            placeholder="Search Brands"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 pl-11 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            type="search"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        </div>

        <div className="mt-4 space-y-2">
          {filteredBrands.length === 0 && (
            <p className="rounded-xl border border-dashed border-slate-200 px-3 py-4 text-center text-xs text-slate-400">
              No brands found.
            </p>
          )}
          {filteredBrands.map((brand) => {
            const checked = selectedBrands.has(brand)
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center justify-between rounded-xl bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-emerald-50"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  {brand}
                </span>
                <span className="text-xs text-slate-400">{checked ? 'Selected' : ''}</span>
              </label>
            )
          })}
        </div>
      </div>
    </aside>
  )
}

export default FilterSidebar

