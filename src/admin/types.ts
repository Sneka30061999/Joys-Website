import type { CategoryId } from '../data/products'

export type Role = 'admin' | 'manager' | 'staff'

export interface Staff {
  id: string
  name: string
  email: string
  role: Role
  active: boolean
  salt: string
  passwordHash: string
  createdAt: string
}

export const STATUSES = [
  'New',
  'Contacted',
  'Requirement Under Review',
  'Quotation Sent',
  'Negotiation',
  'Converted',
  'Lost',
] as const
export type EnquiryStatus = (typeof STATUSES)[number]

export const SOURCES = ['Product / Request Pricing', 'Contact page', 'WhatsApp', 'Phone call', 'Walk-in', 'Referral'] as const

export interface Note {
  id: string
  text: string
  by: string
  at: string
}

export interface Attachment {
  name: string
  type: string
  size: number
  /** Only kept for small images (localStorage demo). */
  dataUrl?: string
}

export interface HistoryItem {
  at: string
  by: string
  text: string
}

export interface Enquiry {
  id: string
  customerId: string
  name: string
  phone: string
  email: string
  company: string
  location: string
  createdAt: string
  source: string
  enquiryType: string
  category: string
  product: string
  quantity: string
  dimensions: string
  finish: string
  application: string
  description: string
  files: Attachment[]
  notes: Note[]
  history: HistoryItem[]
  assignedTo: string
  status: EnquiryStatus
  followUp: string
  quotationAmount: number | null
  quotationDate: string
  quotationNote: string
  demo?: boolean
}

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  company: string
  location: string
  notes: Note[]
  createdAt: string
  demo?: boolean
}

export interface AdminProduct {
  id: string
  slug: string
  name: string
  category: CategoryId
  description: string
  colours: string[]
  finishes: string[]
  dimensions: string[]
  thickness: string[]
  applications: string[]
  images: string[]
  visible: boolean
  archived: boolean
  featured: boolean
  createdAt: string
}

export interface AdminProject {
  id: string
  name: string
  location: string
  category: string
  client: string
  clientApproved: boolean
  materials: string[]
  description: string
  photos: string[]
  pattern: 'veined' | 'speckled' | 'grain' | 'slate'
  colour: string
  published: boolean
  createdAt: string
}

export interface Settings {
  notifyEmail: string
  whatsappEnabled: boolean
  whatsappNumber: string
  customerConfirmation: boolean
  demoMode: boolean
}

export interface OutboxItem {
  id: string
  at: string
  channel: 'email' | 'whatsapp' | 'customer'
  to: string
  subject: string
  body: string
  enquiryId: string
}

export interface ResetRequest {
  email: string
  codeHash: string
  salt: string
  expires: number
}

export interface DB {
  version: 1
  seq: number
  staff: Staff[]
  enquiries: Enquiry[]
  customers: Customer[]
  products: AdminProduct[]
  projects: AdminProject[]
  settings: Settings
  outbox: OutboxItem[]
  resets: ResetRequest[]
}

export type Permission =
  | 'enquiries.edit'
  | 'enquiries.delete'
  | 'enquiries.assign'
  | 'enquiries.export'
  | 'products.edit'
  | 'projects.edit'
  | 'reports.view'
  | 'team.manage'
  | 'settings.manage'

const PERMS: Record<Role, Permission[]> = {
  admin: ['enquiries.edit', 'enquiries.delete', 'enquiries.assign', 'enquiries.export', 'products.edit', 'projects.edit', 'reports.view', 'team.manage', 'settings.manage'],
  manager: ['enquiries.edit', 'enquiries.delete', 'enquiries.assign', 'enquiries.export', 'products.edit', 'projects.edit', 'reports.view'],
  staff: ['enquiries.edit'],
}
export const can = (role: Role | undefined, p: Permission) => !!role && PERMS[role].includes(p)
