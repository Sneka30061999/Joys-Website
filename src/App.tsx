import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'

import EnquiryProvider from './components/EnquiryProvider'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Products = lazy(() => import('./pages/Products'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Projects = lazy(() => import('./pages/Projects'))
const Industries = lazy(() => import('./pages/Industries'))
const Sourcing = lazy(() => import('./pages/Sourcing'))
const Contact = lazy(() => import('./pages/Contact'))
const Faqs = lazy(() => import('./pages/Faqs'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))
const AdminApp = lazy(() => import('./admin/AdminApp'))

/** Scroll to top on navigation and re-scan the page for AOS elements. */
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const t = setTimeout(() => AOS.refreshHard(), 80)
    return () => clearTimeout(t)
  }, [pathname])
  return null
}

/**
 * First visit of a browser session lands on the admin dashboard (it asks to sign in if needed).
 * Afterwards "Home" shows the public homepage as normal.
 */
/**
 * Router base path, taken from Vite's `base` (/Joys-Website/) but keeping whatever letter-case the
 * visitor's URL uses, so links and refreshes never flip between /Joys-Website and /Joys-website.
 */
const ROUTER_BASE = (() => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const path = window.location.pathname
  return base && path.toLowerCase().startsWith(base.toLowerCase()) ? path.slice(0, base.length) : base
})()

let pendingEntryRedirect = (() => {
  try {
    const first = !sessionStorage.getItem('jmg_entered')
    sessionStorage.setItem('jmg_entered', '1')
    // only when the session starts on the homepage itself (not when it starts on, say, /products)
    const atHome = window.location.pathname.replace(/\/+$/, '').toLowerCase() === ROUTER_BASE.toLowerCase()
    return first && atHome
  } catch {
    return false
  }
})()
function EntryRedirect() {
  const first = pendingEntryRedirect
  // consume after commit, so StrictMode's double render still sees the same answer
  useEffect(() => {
    pendingEntryRedirect = false
  }, [])
  return first ? <Navigate to="/admin" replace /> : <Home />
}

/** The public marketing site: navbar, footer, enquiry modal and WhatsApp button around the routes. */
function PublicSite() {
  return (
    <EnquiryProvider>
      <RouteEffects />
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<EntryRedirect />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/sourcing" element={<Sourcing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
            <Route path="/terms-and-conditions" element={<Legal kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFab />
    </EnquiryProvider>
  )
}

export default function App() {
  useEffect(() => {
    // Reduced-motion users get content without animation via CSS (see index.css)
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 })
  }, [])

  return (
    <BrowserRouter basename={`${ROUTER_BASE}/`}>
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route path="*" element={<PublicSite />} />
      </Routes>
    </BrowserRouter>
  )
}
