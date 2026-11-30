import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Upload } from 'lucide-react'
import { CATEGORIES, categoryById, type CategoryId } from '../data/products'
import { EMAIL_RE, PHONE_RE, submitEnquiry } from '../lib/utils'

interface Props {
  mode: 'product' | 'general'
  product?: string
  category?: CategoryId
}

const ENQUIRY_TYPES = ['Product Enquiry', 'Request Pricing', 'Bulk Requirement', 'Project Enquiry', 'General Enquiry']
const MAX_FILE = 5 * 1024 * 1024
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

type Errors = Partial<Record<string, string>>

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-dark">
        {label} {required && <span className="text-red-700">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-700">{error}</span>}
    </label>
  )
}

export default function EnquiryForm({ mode, product, category }: Props) {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [ref, setRef] = useState('')
  const [fileName, setFileName] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const data: Record<string, string> = {}
    fd.forEach((v, k) => {
      if (typeof v === 'string') data[k] = v.trim()
    })

    // Honeypot – bots fill this hidden field
    if (data.website) return

    const err: Errors = {}
    if (!data.name) err.name = 'Please enter your full name.'
    if (!PHONE_RE.test(data.phone ?? '')) err.phone = 'Enter a valid phone number.'
    if (!data.category) err.category = 'Select a product category.'
    if (!data.location) err.location = 'Please enter your location.'
    if (data.email && !EMAIL_RE.test(data.email)) err.email = 'Enter a valid email address.'
    if (!data.consent) err.consent = 'Please accept to continue.'
    const file = fd.get('file')
    if (file instanceof File && file.size > 0) {
      if (!OK_TYPES.includes(file.type)) err.file = 'Upload a JPG, PNG, WebP or PDF.'
      else if (file.size > MAX_FILE) err.file = 'File must be under 5 MB.'
    }
    setErrors(err)
    if (Object.keys(err).length) return

    setStatus('sending')
    data.category = categoryById(data.category as CategoryId).name
    delete data.website
    delete data.file
    if (file instanceof File && file.size > 0) data.fileName = file.name
    const id = await submitEnquiry(data, mode === 'product' ? 'Product / Request Pricing' : 'Contact page')
    setRef(id)
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-gold/30 bg-white p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto text-gold" size={48} />
        <h3 className="mt-4 text-2xl">Enquiry received</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-bronze/75">
          Thank you for contacting Joys Marbles &amp; Granites. Your enquiry has been received. Our team will get in touch with you shortly.
        </p>
        <p className="mt-4 text-xs uppercase tracking-widest text-gold">Reference · {ref}</p>
      </div>
    )
  }

  const cls = (k: string) => `field ${errors[k] ? 'border-red-600 focus:border-red-600 focus:ring-red-200' : ''}`

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Field label="Full Name" required error={errors.name}>
        <input name="name" autoComplete="name" className={cls('name')} placeholder="Your name" />
      </Field>
      <Field label="Phone Number" required error={errors.phone}>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={cls('phone')} placeholder="+91 …" />
      </Field>

      {mode === 'general' && (
        <Field label="Enquiry Type">
          <select name="enquiryType" className="field" defaultValue="General Enquiry">
            {ENQUIRY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      )}

      <Field label="Product Category" required error={errors.category}>
        <select name="category" className={cls('category')} defaultValue={category ?? ''}>
          <option value="" disabled>
            Select category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Location" required error={errors.location}>
        <input name="location" autoComplete="address-level2" className={cls('location')} placeholder="City / project location" />
      </Field>

      <Field label="Email Address" error={errors.email}>
        <input name="email" type="email" autoComplete="email" className={cls('email')} placeholder="you@company.com" />
      </Field>
      <Field label="Company Name">
        <input name="company" autoComplete="organization" className="field" placeholder="Optional" />
      </Field>

      {mode === 'product' && (
        <>
          <Field label="Selected Stone">
            <input name="selectedStone" defaultValue={product ?? ''} className="field" placeholder="e.g. Makrana White Marble" />
          </Field>
          <Field label="Required Quantity">
            <input name="quantity" className="field" placeholder="e.g. 2,500 sq ft" />
          </Field>
          <Field label="Required Dimensions">
            <input name="dimensions" className="field" placeholder="e.g. 600 × 600 mm" />
          </Field>
          <Field label="Preferred Finish">
            <select name="finish" className="field" defaultValue="">
              <option value="">No preference</option>
              <option>Polished</option>
              <option>Honed</option>
              <option>Textured</option>
              <option>Lapatra</option>
              <option>Natural</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Intended Application">
              <input name="application" className="field" placeholder="Flooring, countertop, cladding…" />
            </Field>
          </div>
        </>
      )}

      <div className="sm:col-span-2">
        <Field label={mode === 'general' ? 'Message' : 'Project Description'}>
          <textarea name="message" rows={4} className="field resize-y" placeholder="Tell us about your requirement" />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field label="Reference Image / Drawing (optional)" error={errors.file}>
          <span className="field flex cursor-pointer items-center gap-3 text-bronze/60">
            <Upload size={16} className="shrink-0 text-gold" />
            <span className="truncate">{fileName || 'JPG, PNG, WebP or PDF · max 5 MB'}</span>
            <input
              name="file"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.pdf"
              className="sr-only"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
            />
          </span>
        </Field>
      </div>

      <label className="flex items-start gap-3 text-xs leading-relaxed text-bronze/70 sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" className="mt-0.5 h-4 w-4 shrink-0 accent-gold" />
        <span>
          I agree to Joys Marbles &amp; Granites contacting me about this enquiry and storing my details to respond, as described in the{' '}
          <a href={`${import.meta.env.BASE_URL}privacy-policy`} target="_blank" rel="noreferrer" className="text-gold underline">
            Privacy Policy
          </a>
          .
          {errors.consent && <span className="mt-1 block text-red-700">{errors.consent}</span>}
        </span>
      </label>

      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full sm:col-span-2 disabled:opacity-70">
        {status === 'sending' ? <Loader2 className="animate-spin" size={18} /> : null}
        {mode === 'general' ? 'SUBMIT YOUR ENQUIRY' : 'SUBMIT ENQUIRY'}
      </button>
    </form>
  )
}
