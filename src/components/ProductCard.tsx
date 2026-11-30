import { Link } from 'react-router-dom'
import StoneSwatch from './StoneSwatch'
import { useEnquiry } from './EnquiryProvider'
import { categoryById, type Product } from '../data/products'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { openEnquiry } = useEnquiry()
  const cat = categoryById(product.category)
  const seed = (product.slug.length * 7 + index) % 60

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden" data-aos="fade-up" data-aos-delay={(index % 4) * 60}>
      <Link to={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View ${product.name}`}>
        <div className="h-full w-full transition duration-700 group-hover:scale-110">
          <StoneSwatch colour={product.colour} pattern={cat.pattern} seed={seed} label={product.name} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-dark backdrop-blur">
          {cat.name}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl leading-tight">{product.name}</h3>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-bronze/70">
          <div><dt className="inline font-semibold text-gold-dark">Colour: </dt><dd className="inline">{product.colour}</dd></div>
          <div><dt className="inline font-semibold text-gold-dark">Finish: </dt><dd className="inline">{product.finishes.join(', ')}</dd></div>
        </dl>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-bronze/70">{product.description}</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
          <Link to={`/products/${product.slug}`} className="btn-outline px-3 text-xs">
            View Details
          </Link>
          <button onClick={() => openEnquiry({ product: product.name, category: product.category })} className="btn-gold px-3 text-xs">
            Request Pricing
          </button>
        </div>
      </div>
    </article>
  )
}
