import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AOS from 'aos'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHero } from '../components/ui'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS, type CategoryId } from '../data/products'
import { useSeo } from '../hooks/useSeo'

const PAGE = 24

const uniq = (arr: string[]) => [...new Set(arr)].sort()

export default function Products() {
  useSeo('Products', 'Explore marbles, granites, Kota stones, quartz and Kadapa stones. Request pricing for natural stone for residential, commercial and construction projects.')
  const [params, setParams] = useSearchParams()
  const category = (params.get('category') ?? '') as CategoryId | ''
  const [q, setQ] = useState('')
  const [colour, setColour] = useState('')
  const [finish, setFinish] = useState('')
  const [application, setApplication] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const [showFilters, setShowFilters] = useState(false)

  const setCategory = (c: string) => {
    const next = new URLSearchParams(params)
    if (c) next.set('category', c)
    else next.delete('category')
    setParams(next, { replace: true })
  }

  // Filter options only come from real product data
  const pool = useMemo(() => PRODUCTS.filter((p) => !category || p.category === category), [category])
  const colours = useMemo(() => uniq(pool.map((p) => p.colour)), [pool])
  const finishes = useMemo(() => uniq(pool.flatMap((p) => p.finishes)), [pool])
  const applications = useMemo(() => uniq(pool.flatMap((p) => p.applications)), [pool])

  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    return pool.filter(
      (p) =>
        (!colour || p.colour === colour) &&
        (!finish || p.finishes.includes(finish)) &&
        (!application || p.applications.includes(application)) &&
        (!s || [p.name, p.colour, p.category.replace('-', ' '), p.finishes.join(' '), p.applications.join(' ')].join(' ').toLowerCase().includes(s)),
    )
  }, [pool, q, colour, finish, application])

  useEffect(() => setLimit(PAGE), [category, q, colour, finish, application])
  useEffect(() => {
    const t = setTimeout(() => AOS.refreshHard(), 60)
    return () => clearTimeout(t)
  }, [results, limit])

  const reset = () => { setQ(''); setColour(''); setFinish(''); setApplication(''); setCategory('') }
  const active = [category, colour, finish, application, q].filter(Boolean).length
  const activeCat = CATEGORIES.find((c) => c.id === category)

  const Select = ({ label, value, set, options }: { label: string; value: string; set: (v: string) => void; options: string[] }) => (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-gold-dark">{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)} className="field py-2.5">
        <option value="">All</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )

  return (
    <>
      <PageHero eyebrow="Product Catalogue" title="Explore the art of natural stone." text="Discover a selection of natural stones suited to different architectural, residential and commercial applications." colour="Green" pattern="veined" />

      <section className="section-y !pt-10 sm:!pt-14">
        <div className="container-x">
          {/* Category tabs */}
          <div className="-mx-5 mb-6 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" data-aos="fade-up">
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
              {[{ id: '', name: 'All Stones' }, ...CATEGORIES].map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setCategory(c.id); setColour(''); setFinish(''); setApplication('') }}
                  className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition ${category === c.id ? 'border-gold bg-gold text-cream shadow-md shadow-gold/25' : 'border-mist bg-white text-bronze/75 hover:border-gold hover:text-gold'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {activeCat && (
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-relaxed text-bronze/70" data-aos="fade-up">{activeCat.description}</p>
          )}

          {/* Search + filters */}
          <div className="card mb-8 p-4 sm:p-5" data-aos="fade-up">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
                <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search by stone name, category, colour…" className="field pl-11" aria-label="Search products" />
              </div>
              <button onClick={() => setShowFilters((s) => !s)} className="btn-outline px-4 lg:hidden" aria-expanded={showFilters} aria-label="Toggle filters">
                <SlidersHorizontal size={16} /> <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
            <div className={`${showFilters ? 'grid' : 'hidden'} mt-4 grid-cols-1 gap-3 sm:grid-cols-3 lg:grid`}>
              <Select label="Colour" value={colour} set={setColour} options={colours} />
              <Select label="Finish" value={finish} set={setFinish} options={finishes} />
              <Select label="Application" value={application} set={setApplication} options={applications} />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-bronze/60">
              <span>Showing {Math.min(limit, results.length)} of {results.length} stones</span>
              {active > 0 && (
                <button onClick={reset} className="inline-flex items-center gap-1 font-semibold text-gold hover:text-gold-dark"><X size={14} /> Clear all</button>
              )}
            </div>
          </div>

          {/* Grid */}
          {results.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.slice(0, limit).map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gold/40 p-12 text-center">
              <p className="font-display text-3xl text-gold-dark">No stones match your search</p>
              <p className="mt-2 text-sm text-bronze/60">Try clearing a filter — or tell us what you need and we'll source it.</p>
              <button onClick={reset} className="btn-outline mt-5">Clear filters</button>
            </div>
          )}

          {limit < results.length && (
            <div className="mt-10 text-center">
              <button onClick={() => setLimit((l) => l + PAGE)} className="btn-gold">LOAD MORE STONES</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
