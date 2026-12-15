import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, ImagePlus, Info, Plus, Star, X } from 'lucide-react'
import { STATUS_STYLE, compressImage } from './lib'
import type { EnquiryStatus } from './types'

/* ───────── buttons ───────── */
type Variant = 'primary' | 'outline' | 'ghost' | 'danger'
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-gold text-cream hover:bg-gold-dark shadow-sm',
  outline: 'border border-gold/50 bg-white text-gold-dark hover:bg-gold-soft/50',
  ghost: 'text-gold-dark hover:bg-gold-soft/60',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}
export function Button({ variant = 'primary', size = 'md', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' }) {
  return (
    <button
      type="button"
      {...p}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${size === 'sm' ? 'min-h-9 px-3 text-xs' : 'min-h-11 px-4 text-sm'} ${VARIANTS[variant]} ${className}`}
    />
  )
}

/* ───────── layout bits ───────── */
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl leading-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-bronze/65">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Card({ title, actions, children, className = '', pad = true }: { title?: string; actions?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-mist bg-white shadow-sm ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-mist px-4 py-3 sm:px-5">
          {title && <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-gold-dark">{title}</h2>}
          {actions}
        </header>
      )}
      <div className={pad ? 'p-4 sm:p-5' : ''}>{children}</div>
    </section>
  )
}

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${STATUS_STYLE[status]}`}>{status}</span>
}

export function Pill({ children, tone = 'gray' }: { children: ReactNode; tone?: 'gray' | 'green' | 'gold' | 'red' }) {
  const t = { gray: 'bg-mist/70 text-bronze/70', green: 'bg-emerald-100 text-emerald-800', gold: 'bg-gold-soft text-gold-dark', red: 'bg-rose-100 text-rose-800' }[tone]
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${t}`}>{children}</span>
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="px-4 py-12 text-center">
      <p className="font-display text-2xl text-gold-dark">{title}</p>
      {hint && <p className="mt-1 text-sm text-bronze/60">{hint}</p>}
    </div>
  )
}

export function Pagination({ page, pages, total, onPage }: { page: number; pages: number; total: number; onPage: (p: number) => void }) {
  if (pages <= 1) return <p className="px-4 py-3 text-xs text-bronze/55">{total} result{total === 1 ? '' : 's'}</p>
  return (
    <div className="flex items-center justify-between gap-3 border-t border-mist px-4 py-3 text-xs text-bronze/65">
      <span>{total} results · Page {page} of {pages}</span>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page"><ChevronLeft size={14} /></Button>
        <Button size="sm" variant="outline" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Next page"><ChevronRight size={14} /></Button>
      </div>
    </div>
  )
}

/* ───────── form fields ───────── */
export function Field({ label, hint, error, children, className = '' }: { label: string; hint?: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-dark">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-bronze/55">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-rose-700">{error}</span>}
    </label>
  )
}

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:opacity-50 ${checked ? 'bg-gold' : 'bg-mist'}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  )
}

export function TagInput({ value, onChange, suggestions = [], placeholder }: { value: string[]; onChange: (v: string[]) => void; suggestions?: string[]; placeholder?: string }) {
  const [text, setText] = useState('')
  const listId = useId()
  const add = (raw: string) => {
    const v = raw.trim()
    if (v && !value.some((x) => x.toLowerCase() === v.toLowerCase())) onChange([...value, v])
    setText('')
  }
  return (
    <div className="field flex min-h-12 flex-wrap items-center gap-1.5 !py-2">
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-1 text-xs font-medium text-gold-dark">
          {t}
          <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))} className="rounded-full hover:text-rose-700"><X size={12} /></button>
        </span>
      ))}
      <input
        value={text}
        list={listId}
        placeholder={value.length ? '' : placeholder}
        onChange={(e) => (e.target.value.endsWith(',') ? add(e.target.value.slice(0, -1)) : setText(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === 'Enter') { e.preventDefault(); add(text) }
          else if (e.key === 'Backspace' && !text && value.length) onChange(value.slice(0, -1))
        }}
        onBlur={() => add(text)}
        className="min-w-[8ch] flex-1 bg-transparent py-1 text-sm outline-none"
      />
      <datalist id={listId}>{suggestions.filter((s) => !value.includes(s)).map((s) => <option key={s} value={s} />)}</datalist>
    </div>
  )
}

export function ImagePicker({ value, onChange, max = 8 }: { value: string[]; onChange: (v: string[]) => void; max?: number }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(files: FileList | null) {
    if (!files?.length) return
    setBusy(true)
    setErr('')
    const next = [...value]
    for (const f of [...files]) {
      if (next.length >= max) { setErr(`Maximum ${max} images.`); break }
      if (!f.type.startsWith('image/')) { setErr('Only image files are allowed.'); continue }
      try { next.push(await compressImage(f)) } catch { setErr('One image could not be read.') }
    }
    onChange(next)
    setBusy(false)
  }
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {value.map((src, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-xl border border-mist bg-mist/40">
            <img src={src} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold text-cream">Cover</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/60 p-1.5 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
              {i !== 0 ? (
                <button type="button" aria-label="Make cover image" onClick={() => onChange([src, ...value.filter((_, j) => j !== i)])} className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-gold-dark"><Star size={13} /></button>
              ) : <span />}
              <button type="button" aria-label="Remove image" onClick={() => onChange(value.filter((_, j) => j !== i))} className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-rose-700"><X size={14} /></button>
            </div>
          </div>
        ))}
        {value.length < max && (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-gold/40 text-xs font-medium text-gold transition hover:bg-gold-soft/40">
            <ImagePlus size={20} />
            {busy ? 'Adding…' : 'Add images'}
            <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void pick(e.target.files); e.target.value = '' }} />
          </label>
        )}
      </div>
      {err && <p className="mt-2 text-xs text-rose-700">{err}</p>}
      <p className="mt-2 text-xs text-bronze/55">Images are resized automatically. The first image is the cover.</p>
    </div>
  )
}

/* ───────── dialogs ───────── */
export function Modal({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-bronze/60 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`flex max-h-[94dvh] w-full flex-col rounded-t-3xl bg-cream shadow-2xl outline-none sm:rounded-3xl ${wide ? 'max-w-3xl' : 'max-w-lg'}`}>
        <header className="flex items-center justify-between gap-3 border-b border-mist px-5 py-4">
          <h2 className="text-2xl">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-mist bg-white text-gold hover:bg-gold hover:text-cream"><X size={18} /></button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <footer className="flex flex-col-reverse gap-2 border-t border-mist px-5 py-4 sm:flex-row sm:justify-end">{footer}</footer>}
      </div>
    </div>
  )
}

export function useConfirm() {
  const [state, setState] = useState<{ title: string; body: string; label: string; run: () => void } | null>(null)
  const ask = useCallback((title: string, body: string, run: () => void, label = 'Delete') => setState({ title, body, run, label }), [])
  const dialog = (
    <Modal
      open={!!state}
      onClose={() => setState(null)}
      title={state?.title ?? ''}
      footer={
        <>
          <Button variant="outline" onClick={() => setState(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => { state?.run(); setState(null) }}>{state?.label}</Button>
        </>
      }
    >
      <p className="flex gap-3 text-sm leading-relaxed text-bronze/80"><AlertTriangle className="mt-0.5 shrink-0 text-rose-600" size={18} />{state?.body}</p>
    </Modal>
  )
  return { ask, dialog }
}

/* ───────── toasts ───────── */
interface Toast { id: number; text: string; tone: 'ok' | 'err' }
const ToastCtx = createContext<(text: string, tone?: 'ok' | 'err') => void>(() => {})
// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Toast[]>([])
  const push = useCallback((text: string, tone: 'ok' | 'err' = 'ok') => {
    const id = Date.now() + Math.random()
    setList((l) => [...l, { id, text, tone }])
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 3800)
  }, [])
  const value = useMemo(() => push, [push])
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[120] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {list.map((t) => (
          <div key={t.id} className={`pointer-events-auto flex max-w-md items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-xl ${t.tone === 'ok' ? 'bg-bronze' : 'bg-rose-700'}`}>
            {t.tone === 'ok' ? <CheckCircle2 size={16} className="shrink-0 text-gold-soft" /> : <Info size={16} className="shrink-0" />}
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

/* ───────── charts (dependency-free) ───────── */
export function BarChart({ data, colour = '#735a37' }: { data: { label: string; value: number }[]; colour?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <div className="flex h-48 items-end gap-1.5 sm:gap-3" role="img" aria-label={`Bar chart: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`}>
      {data.map((d) => (
        <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
          <span className="text-[11px] font-semibold text-bronze/70">{d.value}</span>
          <div className="w-full max-w-10 rounded-t-md transition-all" style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value ? 4 : 0, background: colour }} />
          <span className="w-full truncate text-center text-[10px] text-bronze/55 sm:text-[11px]">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function HBars({ data, colour = '#735a37', limit = 8 }: { data: { label: string; value: number }[]; colour?: string; limit?: number }) {
  const rows = data.slice(0, limit)
  const max = Math.max(1, ...rows.map((d) => d.value))
  if (!rows.length) return <p className="py-6 text-center text-sm text-bronze/55">No data yet</p>
  return (
    <ul className="space-y-3">
      {rows.map((d) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between gap-3 text-xs"><span className="truncate font-medium text-bronze/80">{d.label}</span><span className="font-semibold text-gold-dark">{d.value}</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-mist/70"><div className="h-full rounded-full" style={{ width: `${(d.value / max) * 100}%`, background: colour }} /></div>
        </li>
      ))}
    </ul>
  )
}

export function Donut({ data }: { data: { label: string; value: number; colour: string }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const R = 15.9155
  let acc = 0
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" role="img" aria-label={`Status split: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`}>
          <circle cx="18" cy="18" r={R} fill="none" stroke="#e5e7eb" strokeWidth="4.5" />
          {total > 0 && data.filter((d) => d.value).map((d) => {
            const len = (d.value / total) * 100
            const el = <circle key={d.label} cx="18" cy="18" r={R} fill="none" stroke={d.colour} strokeWidth="4.5" strokeDasharray={`${len} ${100 - len}`} strokeDashoffset={-acc} />
            acc += len
            return el
          })}
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center"><span className="font-display text-3xl font-bold text-gold-dark">{total}</span><span className="text-[10px] uppercase tracking-widest text-bronze/55">Enquiries</span></div>
      </div>
      <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-1.5 text-xs min-[380px]:grid-cols-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2"><i className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: d.colour }} /><span className="truncate text-bronze/75">{d.label}</span></span>
            <span className="font-semibold text-bronze">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <Button onClick={onClick}><Plus size={16} />{children}</Button>
}
