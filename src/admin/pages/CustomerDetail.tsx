import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Repeat } from 'lucide-react'
import { addCustomerNote, phoneKey, saveCustomer, useDB } from '../store'
import { useAuth } from '../auth'
import { Button, Card, Field, Pill, StatusBadge, useToast } from '../ui'
import { fmtDate, fmtINR } from '../lib'
import { EMAIL_RE, PHONE_RE } from '../../lib/utils'
import type { Customer } from '../types'

function EditForm({ c, onSaved }: { c: Customer; onSaved: () => void }) {
  const db = useDB()
  const toast = useToast()
  const [f, setF] = useState({ name: c.name, phone: c.phone, email: c.email, company: c.company, location: c.location })
  const [err, setErr] = useState<Record<string, string>>({})
  const { can } = useAuth()
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  function save() {
    const x: Record<string, string> = {}
    if (!f.name.trim()) x.name = 'Name is required.'
    if (!PHONE_RE.test(f.phone.trim())) x.phone = 'Enter a valid phone number.'
    if (f.email.trim() && !EMAIL_RE.test(f.email.trim())) x.email = 'Enter a valid email.'
    const dup = db.customers.find((o) => o.id !== c.id && phoneKey(o.phone) === phoneKey(f.phone))
    if (dup) x.phone = `Already used by ${dup.name}.`
    setErr(x)
    if (Object.keys(x).length) return
    saveCustomer(c.id, { name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), company: f.company.trim(), location: f.location.trim() })
    toast('Contact details updated')
    onSaved()
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Name" error={err.name}><input className="field" value={f.name} onChange={set('name')} disabled={!can('enquiries.edit')} /></Field>
      <Field label="Phone" error={err.phone}><input className="field" value={f.phone} onChange={set('phone')} disabled={!can('enquiries.edit')} /></Field>
      <Field label="Email" error={err.email}><input className="field" value={f.email} onChange={set('email')} disabled={!can('enquiries.edit')} /></Field>
      <Field label="Company"><input className="field" value={f.company} onChange={set('company')} disabled={!can('enquiries.edit')} /></Field>
      <Field label="Location" className="sm:col-span-2"><input className="field" value={f.location} onChange={set('location')} disabled={!can('enquiries.edit')} /></Field>
      {can('enquiries.edit') && <div className="sm:col-span-2"><Button onClick={save}>Save contact details</Button></div>}
    </div>
  )
}

export default function CustomerDetail() {
  const { id } = useParams()
  const db = useDB()
  const { user, can } = useAuth()
  const toast = useToast()
  const [note, setNote] = useState('')
  const c = db.customers.find((x) => x.id === id)
  if (!c) return <Card><p className="py-8 text-center text-sm">Customer not found. <Link to="/admin/customers" className="text-gold underline">Back to customers</Link></p></Card>

  const list = db.enquiries.filter((e) => e.customerId === c.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const won = list.filter((e) => e.status === 'Converted').reduce((s, e) => s + (e.quotationAmount ?? 0), 0)

  return (
    <>
      <Link to="/admin/customers" className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-dark"><ArrowLeft size={16} />All customers</Link>
      <div className="mb-5 flex flex-wrap items-center gap-2"><h1 className="text-3xl sm:text-4xl">{c.name}</h1>{list.length > 1 && <Pill tone="gold"><Repeat size={11} />Repeat · {list.length} enquiries</Pill>}</div>

      <div className="grid gap-5 xl:grid-cols-[1fr_24rem]">
        <div className="space-y-5">
          <Card title="Contact details"><EditForm key={c.id + c.phone + c.email} c={c} onSaved={() => {}} /></Card>
          <Card title={`Enquiry history (${list.length})`} pad={false}>
            {list.length === 0 ? <p className="p-5 text-sm text-bronze/55">No enquiries on record.</p> : (
              <ul className="divide-y divide-mist">
                {list.map((e) => (
                  <li key={e.id}>
                    <Link to={`/admin/enquiries/${e.id}`} className="flex flex-col gap-2 px-4 py-3.5 hover:bg-gold-soft/30 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                      <span className="min-w-0"><span className="block text-sm font-semibold text-gold-dark">{e.id} <span className="font-normal text-bronze/55">· {fmtDate(e.createdAt)}</span></span><span className="block truncate text-sm">{e.product || e.category}{e.quantity && ` · ${e.quantity}`}</span></span>
                      <span className="flex items-center gap-3"><StatusBadge status={e.status} />{e.quotationAmount != null && <span className="text-xs font-semibold text-bronze/70">{fmtINR(e.quotationAmount)}</span>}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <div className="space-y-5">
          <Card title="Summary">
            <dl className="grid grid-cols-2 gap-4 text-center">
              <div><dd className="font-display text-3xl font-bold text-gold-dark">{list.length}</dd><dt className="text-xs text-bronze/60">Enquiries</dt></div>
              <div><dd className="font-display text-3xl font-bold text-gold-dark">{list.filter((e) => e.status === 'Converted').length}</dd><dt className="text-xs text-bronze/60">Converted</dt></div>
              <div className="col-span-2"><dd className="font-display text-2xl font-bold text-gold-dark">{fmtINR(won)}</dd><dt className="text-xs text-bronze/60">Converted quotation value</dt></div>
            </dl>
            <p className="mt-4 text-center text-xs text-bronze/50">Customer since {fmtDate(c.createdAt)}</p>
          </Card>
          <Card title="Internal notes">
            {can('enquiries.edit') && (
              <div className="mb-4 space-y-2">
                <textarea className="field resize-y" rows={3} placeholder="Add a note about this customer…" value={note} onChange={(e) => setNote(e.target.value)} />
                <Button className="w-full" disabled={!note.trim()} onClick={() => { addCustomerNote(c.id, note.trim(), user?.name ?? 'Admin'); setNote(''); toast('Note added') }}>Add note</Button>
              </div>
            )}
            {c.notes.length === 0 ? <p className="text-sm text-bronze/55">No notes yet.</p> : (
              <ul className="space-y-3">{c.notes.map((n) => <li key={n.id} className="rounded-xl bg-cream p-3 text-sm"><p className="whitespace-pre-wrap">{n.text}</p><p className="mt-1.5 text-[11px] text-bronze/55">{n.by} · {fmtDate(n.at, true)}</p></li>)}</ul>
            )}
          </Card>
        </div>
      </div>
    </>
  )
}
