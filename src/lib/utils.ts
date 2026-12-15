import { SITE } from '../config'
import { createEnquiry } from '../admin/store'
import { toAttachment } from '../admin/lib'

/** Build a wa.me link with an optional pre-filled message. */
export function waLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${SITE.whatsapp}${text}`
}

export function productWaMessage(productName: string) {
  return `Hello Joys Marbles & Granites, I'm interested in "${productName}". Please share pricing and availability details.`
}

/**
 * Saves the enquiry to the admin data store (see src/admin/store.ts) and returns its unique ID.
 * Demo persistence is localStorage – swap createEnquiry() for a POST to your backend to go live.
 */
export async function submitEnquiry(data: Record<string, string>, source: string, file?: File): Promise<string> {
  const attachment = file ? await toAttachment(file) : undefined
  const id = createEnquiry(data, source, attachment)
  await new Promise((r) => setTimeout(r, 400))
  return id
}

export const PHONE_RE = /^[+]?[\d\s-]{8,16}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
