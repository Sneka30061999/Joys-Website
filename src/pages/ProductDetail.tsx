import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import StoneSwatch from '../components/StoneSwatch'
import ProductCard from '../components/ProductCard'
import { useEnquiry } from '../components/EnquiryProvider'
import { CtaBand } from '../components/ui'
import { categoryById, PRODUCTS, productBySlug } from '../data/products'
import { useSeo } from '../hooks/useSeo'
import { productWaMessage, waLink } from '../lib/utils'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = productBySlug(slug)
  const { openEnquiry } = useEnquiry()
  useSeo(product?.name, product?.description)
  if (!product) return <NotFound />

  const cat = categoryById(product.category)
  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4)
  const seed = product.slug.length * 7

  const specs: [string, string][] = [
    ['Category', cat.name],
    ['Colour', product.colour],
    ['Finish', product.finishes.join(', ')],
    ['Thickness', 'On request'],
    ['Dimensions', 'Custom sizes on request'],
  ]

  return (
    <>
      <section className="pb-12 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="container-x">
          <Link to="/products" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-dark"><ArrowLeft size={16} /> Back to collection</Link>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            {/* Gallery */}
            <div data-aos="fade-right">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-gold/20 lg:aspect-square">
                <StoneSwatch colour={product.colour} pattern={cat.pattern} seed={seed} label={product.name} />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[seed + 11, seed + 23, seed + 37].map((s) => (
                  <div key={s} className="aspect-[4/3] overflow-hidden rounded-xl border border-mist">
                    <StoneSwatch colour={product.colour} pattern={cat.pattern} seed={s} />
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center text-[11px] text-bronze/50">Illustrative texture — actual stone may vary. Request samples for exact tones.</p>
            </div>

            {/* Info */}
            <div data-aos="fade-left">
              <p className="eyebrow">{cat.name}</p>
              <h1 className="mt-3 text-4xl leading-tight sm:text-5xl lg:text-6xl">{product.name}</h1>
              <p className="mt-5 leading-relaxed text-bronze/75">{product.description}</p>

              <dl className="mt-7 divide-y divide-mist overflow-hidden rounded-2xl border border-mist bg-white/70">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-5 py-3.5 text-sm">
                    <dt className="font-semibold text-gold-dark">{k}</dt>
                    <dd className="text-right text-bronze/75">{v}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mt-7 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">Recommended applications</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.applications.map((a) => <li key={a} className="rounded-full bg-gold-soft px-4 py-1.5 text-xs font-medium text-gold-dark">{a}</li>)}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => openEnquiry({ product: product.name, category: product.category })} className="btn-gold flex-1">REQUEST PRICING FOR THIS STONE</button>
                <a href={waLink(productWaMessage(product.name))} target="_blank" rel="noreferrer" className="btn-outline flex-1"><MessageCircle size={16} /> ENQUIRE ON WHATSAPP</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y bg-mist/60">
          <div className="container-x">
            <h2 className="mb-8 text-center text-4xl sm:text-5xl" data-aos="fade-up">Related stones</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
