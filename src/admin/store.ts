/**
 * Admin data layer.
 *
 * ⚠️ DEMO PERSISTENCE: everything lives in this browser's localStorage so the panel works on static
 * hosting (GitHub Pages) with no server. Every function exported here is a thin, synchronous
 * wrapper around `update()` – to go live, replace the bodies with calls to your backend API and
 * keep the signatures. Authentication in `auth.tsx` must also move server-side.
 */
import { useSyncExternalStore } from 'react'
import { PRODUCTS } from '../data/products'
import { PROJECTS } from '../data/content'
import { SITE } from '../config'
import type {
  AdminProduct,
  AdminProject,
  Attachment,
  Customer,
  DB,
  Enquiry,
  Note,
  OutboxItem,
  Settings,
  Staff,
} from './types'

const KEY = 'jmg_admin_db_v2'

/* ───────── helpers ───────── */
export const uid = (p = 'id') => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
export const todayStr = () => toDateStr(new Date())
export function toDateStr(d: Date) {
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}
export const phoneKey = (p: string) => p.replace(/\D/g, '').slice(-10)

/* ───────── seed data ───────── */
function seedSettings(): Settings {
  return { notifyEmail: SITE.email, whatsappEnabled: false, whatsappNumber: SITE.whatsapp, customerConfirmation: true, demoMode: true }
}

function seedStaff(): Staff[] {
  const at = new Date().toISOString()
  return [
    { id: 'st_admin', name: 'Admin', email: 'admin@joysmarbles.com', role: 'admin', active: true, salt: 'jmg-seed-admin', passwordHash: '08f86d5c634533fa0f87c7055555ab331981f26151efedf012c71267a6cad833', createdAt: at },
  ]
}

function seedProducts(): AdminProduct[] {
  const at = new Date().toISOString()
  return PRODUCTS.map((p) => ({
    id: `pr_${p.slug}`,
    slug: p.slug,
    name: p.name,
    category: p.category,
    description: p.description,
    colours: [p.colour],
    finishes: [...p.finishes],
    dimensions: [],
    thickness: [],
    applications: [...p.applications],
    images: [],
    visible: true,
    archived: false,
    featured: false,
    createdAt: at,
  }))
}

function seedProjects(): AdminProject[] {
  const at = new Date().toISOString()
  return PROJECTS.map((p, i) => ({
    id: `pj_${i}`,
    name: p.name,
    location: p.location,
    category: p.category,
    client: p.client,
    clientApproved: true,
    materials: [],
    description: p.description,
    photos: [],
    pattern: p.pattern,
    colour: p.colour,
    published: true,
    createdAt: at,
  }))
}

function seedDB(): DB {
  return {
    version: 1, seq: 1000, staff: seedStaff(), enquiries: [], customers: [],
    products: seedProducts(), projects: seedProjects(), settings: seedSettings(), outbox: [], resets: [],
  }
}

/* ───────── store plumbing ───────── */
let cache: DB | null = null
const listeners = new Set<() => void>()
let lastError = ''

function load(): DB {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DB
      if (parsed.version === 1) return (cache = parsed)
    }
  } catch {
    /* corrupted or unavailable – fall through to a fresh seed */
  }
  cache = seedDB()
  persist(cache)
  return cache
}

function persist(db: DB) {
  cache = db
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
    lastError = ''
  } catch {
    lastError = 'Browser storage is full – remove some images or old data.'
  }
  listeners.forEach((l) => l())
}

if (typeof window !== 'undefined') {
  // pick up enquiries submitted from the public site in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      cache = null
      listeners.forEach((l) => l())
    }
  })
}

export const getDB = load
export const getStoreError = () => lastError
function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}
export function useDB(): DB {
  return useSyncExternalStore(subscribe, load, load)
}

/** Copy-on-write update: the recipe mutates a deep clone which is then persisted. */
export function update(recipe: (draft: DB) => void) {
  const draft = structuredClone(load())
  recipe(draft)
  persist(draft)
  return lastError
}

/* ───────── notifications (simulated outbox) ───────── */
function queue(db: DB, items: Omit<OutboxItem, 'id' | 'at'>[]) {
  const at = new Date().toISOString()
  db.outbox.unshift(...items.map((i) => ({ ...i, id: uid('nt'), at })))
  db.outbox = db.outbox.slice(0, 100)
}

/* ───────── enquiries ───────── */
export const MAX_STORED_FILE = 250 * 1024

export function createEnquiry(data: Record<string, string>, source: string, file?: Attachment): string {
  let newId = ''
  update((db) => {
    db.seq += 1
    const id = `JMG-ENQ-${db.seq}`
    newId = id
    const now = new Date().toISOString()
    const key = phoneKey(data.phone ?? '')
    const email = (data.email ?? '').toLowerCase()
    let cust = db.customers.find((c) => (key.length >= 8 && phoneKey(c.phone) === key) || (email && c.email.toLowerCase() === email))
    if (!cust) {
      cust = { id: uid('cu'), name: data.name ?? '', phone: data.phone ?? '', email: data.email ?? '', company: data.company ?? '', location: data.location ?? '', notes: [], createdAt: now }
      db.customers.push(cust)
    }
    const enq: Enquiry = {
      id, customerId: cust.id, name: data.name ?? '', phone: data.phone ?? '', email: data.email ?? '', company: data.company ?? '', location: data.location ?? '',
      createdAt: now, source, enquiryType: data.enquiryType ?? 'Product Enquiry', category: data.category ?? '', product: data.selectedStone ?? '',
      quantity: data.quantity ?? '', dimensions: data.dimensions ?? '', finish: data.finish ?? '', application: data.application ?? '', description: data.message ?? '',
      files: file ? [file] : [], notes: [], history: [{ at: now, by: 'System', text: 'Enquiry received' }], assignedTo: '', status: 'New', followUp: '',
      quotationAmount: null, quotationDate: '', quotationNote: '',
    }
    db.enquiries.unshift(enq)

    const summary = `${enq.name} · ${enq.phone}\n${enq.category}${enq.product ? ' – ' + enq.product : ''}\nQty: ${enq.quantity || '—'} · Location: ${enq.location}`
    const items: Omit<OutboxItem, 'id' | 'at'>[] = [
      { channel: 'email', to: db.settings.notifyEmail, subject: `New enquiry ${id}`, body: summary, enquiryId: id },
    ]
    if (db.settings.whatsappEnabled && db.settings.whatsappNumber) items.push({ channel: 'whatsapp', to: db.settings.whatsappNumber, subject: `New enquiry ${id}`, body: summary, enquiryId: id })
    if (db.settings.customerConfirmation && enq.email) {
      items.push({ channel: 'customer', to: enq.email, subject: `We received your enquiry (${id})`, body: `Thank you for contacting ${SITE.name}. Your enquiry has been received. Our team will get in touch with you shortly. Reference: ${id}`, enquiryId: id })
    }
    queue(db, items)
  })
  return newId
}

export function patchEnquiry(id: string, patch: Partial<Enquiry>, actor: string, log?: string) {
  update((db) => {
    const e = db.enquiries.find((x) => x.id === id)
    if (!e) return
    Object.assign(e, patch)
    if (log) e.history.unshift({ at: new Date().toISOString(), by: actor, text: log })
  })
}

export function addNote(list: Note[], text: string, by: string): Note[] {
  return [{ id: uid('n'), text, by, at: new Date().toISOString() }, ...list]
}

export function addEnquiryNote(id: string, text: string, actor: string) {
  update((db) => {
    const e = db.enquiries.find((x) => x.id === id)
    if (e) e.notes = addNote(e.notes, text, actor)
  })
}

export function deleteEnquiry(id: string) {
  update((db) => {
    db.enquiries = db.enquiries.filter((e) => e.id !== id)
  })
}

/* ───────── customers ───────── */
export function saveCustomer(id: string, patch: Partial<Customer>) {
  update((db) => {
    const c = db.customers.find((x) => x.id === id)
    if (!c) return
    Object.assign(c, patch)
    // keep denormalised contact details on the customer's enquiries in sync
    for (const e of db.enquiries) {
      if (e.customerId === id) {
        e.name = c.name; e.phone = c.phone; e.email = c.email; e.company = c.company; e.location = c.location
      }
    }
  })
}

export function addCustomerNote(id: string, text: string, by: string) {
  update((db) => {
    const c = db.customers.find((x) => x.id === id)
    if (c) c.notes = addNote(c.notes, text, by)
  })
}

/* ───────── products / projects ───────── */
export function saveProduct(p: AdminProduct) {
  return update((db) => {
    const i = db.products.findIndex((x) => x.id === p.id)
    if (i >= 0) db.products[i] = p
    else db.products.unshift(p)
  })
}
export function removeProduct(id: string) {
  update((db) => { db.products = db.products.filter((p) => p.id !== id) })
}
export function saveProject(p: AdminProject) {
  return update((db) => {
    const i = db.projects.findIndex((x) => x.id === p.id)
    if (i >= 0) db.projects[i] = p
    else db.projects.unshift(p)
  })
}
export function removeProject(id: string) {
  update((db) => { db.projects = db.projects.filter((p) => p.id !== id) })
}

/* ───────── settings / data tools ───────── */
export function saveSettings(s: Partial<Settings>) {
  update((db) => { Object.assign(db.settings, s) })
}

export function resetEverything() {
  cache = null
  try { localStorage.removeItem(KEY) } catch { /* ignore */ }
  persist(seedDB())
}

export function backupJSON() {
  const { resets: _r, ...rest } = load()
  void _r
  // never put password hashes in a downloadable file
  return JSON.stringify({ ...rest, staff: rest.staff.map(({ passwordHash: _p, salt: _s, ...s }) => { void _p; void _s; return s }) }, null, 2)
}
