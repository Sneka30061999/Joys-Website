import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import EnquiryForm from './EnquiryForm'
import type { CategoryId } from '../data/products'

interface OpenOpts {
  product?: string
  category?: CategoryId
}

interface Ctx {
  openEnquiry: (opts?: OpenOpts) => void
}

const EnquiryContext = createContext<Ctx>({ openEnquiry: () => {} })
// eslint-disable-next-line react-refresh/only-export-components
export const useEnquiry = () => useContext(EnquiryContext)

export default function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [opts, setOpts] = useState<OpenOpts>({})
  const [formKey, setFormKey] = useState(0)

  const openEnquiry = useCallback((o: OpenOpts = {}) => {
    setOpts(o)
    setFormKey((k) => k + 1) // fresh form each time
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close])

  const value = useMemo(() => ({ openEnquiry }), [openEnquiry])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-bronze/60 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-cream p-5 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button
              onClick={close}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-mist bg-white text-gold transition hover:bg-gold hover:text-cream"
            >
              <X size={18} />
            </button>
            <p className="eyebrow">Request Pricing</p>
            <h2 id="enquiry-title" className="mt-2 pr-10 text-3xl sm:text-4xl">
              {opts.product ? 'Request pricing for this stone' : 'Tell us about your project'}
            </h2>
            <p className="mb-6 mt-2 text-sm text-bronze/70">
              Share your requirements and our team will help you explore suitable options and provide pricing.
            </p>
            <EnquiryForm key={formKey} mode="product" product={opts.product} category={opts.category} />
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  )
}
