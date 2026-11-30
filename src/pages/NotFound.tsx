import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo('Page not found')
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-display text-8xl font-bold text-gold/30 sm:text-9xl">404</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">This page has been carved away.</h1>
        <p className="mt-3 text-bronze/70">The page you are looking for doesn't exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-gold">BACK TO HOME</Link>
          <Link to="/products" className="btn-outline">EXPLORE PRODUCTS</Link>
        </div>
      </div>
    </section>
  )
}
