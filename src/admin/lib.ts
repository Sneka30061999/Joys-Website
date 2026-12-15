import type { Enquiry, EnquiryStatus } from './types'
import { MAX_STORED_FILE } from './store'
import type { Attachment } from './types'

export const fmtDate = (iso: string, withTime = false) => {
  if (!iso) return '—'
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}) })
}
export const fmtINR = (n: number | null | undefined) => (n == null ? '—' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n))
export const monthKey = (iso: string) => iso.slice(0, 7)
export const monthLabel = (key: string) => new Date(`${key}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
export const monthLongLabel = (key: string) => new Date(`${key}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

export const isClosed = (s: EnquiryStatus) => s === 'Converted' || s === 'Lost'
export const countBy = <T,>(items: T[], f: (t: T) => string) => {
  const m = new Map<string, number>()
  for (const i of items) {
    const k = f(i) || 'Unknown'
    m.set(k, (m.get(k) ?? 0) + 1)
  }
  return [...m.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
}

export const STATUS_STYLE: Record<EnquiryStatus, string> = {
  New: 'bg-sky-100 text-sky-800 ring-sky-200',
  Contacted: 'bg-indigo-100 text-indigo-800 ring-indigo-200',
  'Requirement Under Review': 'bg-amber-100 text-amber-800 ring-amber-200',
  'Quotation Sent': 'bg-violet-100 text-violet-800 ring-violet-200',
  Negotiation: 'bg-orange-100 text-orange-800 ring-orange-200',
  Converted: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Lost: 'bg-rose-100 text-rose-800 ring-rose-200',
}
export const STATUS_COLOUR: Record<EnquiryStatus, string> = {
  New: '#0ea5e9', Contacted: '#6366f1', 'Requirement Under Review': '#f59e0b', 'Quotation Sent': '#8b5cf6', Negotiation: '#f97316', Converted: '#10b981', Lost: '#f43f5e',
}

/* ───────── export ───────── */
const COLS: [string, (e: Enquiry, staffName: (id: string) => string) => string | number][] = [
  ['Enquiry ID', (e) => e.id],
  ['Date', (e) => fmtDate(e.createdAt)],
  ['Customer', (e) => e.name],
  ['Phone', (e) => e.phone],
  ['Email', (e) => e.email],
  ['Company', (e) => e.company],
  ['Location', (e) => e.location],
  ['Source', (e) => e.source],
  ['Category', (e) => e.category],
  ['Product', (e) => e.product],
  ['Quantity', (e) => e.quantity],
  ['Dimensions', (e) => e.dimensions],
  ['Finish', (e) => e.finish],
  ['Application', (e) => e.application],
  ['Project description', (e) => e.description],
  ['Status', (e) => e.status],
  ['Assigned to', (e, n) => n(e.assignedTo)],
  ['Follow-up', (e) => e.followUp],
  ['Quotation amount (INR)', (e) => e.quotationAmount ?? ''],
  ['Quotation date', (e) => e.quotationDate],
  ['Internal notes', (e) => e.notes.map((n) => `${n.by}: ${n.text}`).join(' | ')],
]

function download(name: string, mime: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Guard against CSV/Excel formula injection from customer-supplied text. */
const safe = (v: string | number) => {
  const s = String(v ?? '')
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
}

export function exportEnquiries(rows: Enquiry[], staffName: (id: string) => string, format: 'csv' | 'xls', name = 'enquiries') {
  const stamp = new Date().toISOString().slice(0, 10)
  const head = COLS.map((c) => c[0])
  const body = rows.map((e) => COLS.map((c) => safe(c[1](e, staffName))))
  if (format === 'csv') {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
    const csv = [head, ...body].map((r) => r.map((v) => esc(String(v))).join(',')).join('\r\n')
    download(`${name}-${stamp}.csv`, 'text/csv;charset=utf-8', `﻿${csv}`)
  } else {
    const h = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const table = `<table border="1"><thead><tr>${head.map((x) => `<th>${h(x)}</th>`).join('')}</tr></thead><tbody>${body
      .map((r) => `<tr>${r.map((v) => `<td>${h(String(v))}</td>`).join('')}</tr>`)
      .join('')}</tbody></table>`
    download(`${name}-${stamp}.xls`, 'application/vnd.ms-excel', `<html><head><meta charset="utf-8"></head><body>${table}</body></html>`)
  }
}

/* ───────── images / files ───────── */
/** Resize + re-encode so a few photos fit in localStorage. */
export function compressImage(file: File, max = 1000, quality = 0.75): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read image')) }
    img.src = url
  })
}

export async function toAttachment(file: File): Promise<Attachment> {
  const a: Attachment = { name: file.name, type: file.type, size: file.size }
  if (file.type.startsWith('image/')) {
    try {
      const d = await compressImage(file, 800, 0.6)
      if (d.length < MAX_STORED_FILE * 1.4) a.dataUrl = d
    } catch { /* keep metadata only */ }
  }
  return a
}

/** The last `n` month keys (YYYY-MM), oldest first, built from local time. */
export function lastMonths(n: number): string[] {
  const out: string[] = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  return out
}
