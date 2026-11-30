import { SITE } from '../config'

/** Build a wa.me link with an optional pre-filled message. */
export function waLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${SITE.whatsapp}${text}`
}

export function productWaMessage(productName: string) {
  return `Hello Joys Marbles & Granites, I'm interested in "${productName}". Please share pricing and availability details.`
}

export interface EnquiryRecord {
  id: string
  createdAt: string
  source: string
  [key: string]: string
}

const KEY = 'jmg_enquiries'

/**
 * Demo persistence: stores the enquiry in localStorage and returns a unique ID.
 * Replace the body with a POST to your backend / admin API (see README).
 */
export async function submitEnquiry(data: Record<string, string>, source: string): Promise<string> {
  const id = `ENQ-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`
  const record: EnquiryRecord = { ...data, id, source, createdAt: new Date().toISOString() }
  try {
    const all: EnquiryRecord[] = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    all.push(record)
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    /* storage unavailable – ignore in demo mode */
  }
  await new Promise((r) => setTimeout(r, 600))
  return id
}

export const PHONE_RE = /^[+]?[\d\s-]{8,16}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
