import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Building2, FileText, Mail, MapPin, MessageCircle, Phone, Repeat, Trash2, User } from 'lucide-react'
import { addEnquiryNote, deleteEnquiry, patchEnquiry, todayStr, useDB } from '../store'
import { useAuth } from '../auth'
import { Button, Card, Field, StatusBadge, useConfirm, useToast, Pill } from '../ui'
import { fmtDate, fmtINR, isClosed } from '../lib'
import { STATUSES, type EnquiryStatus } from '../types'

const custWa = (phone: string, name: string, id: string) => {
  const d = phone.replace(/\D/g, '')
  const num = d.length > 10 ? d : `91${d}`
  return `https://wa.me/${num}?text=${encodeURIComponent(`Hello ${name}, this is Joys Marbles & Granites regarding your enquiry ${id}.`)}`
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-sm sm:grid-cols-[9rem_1fr]">
      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-dark/80">{label}</dt>
      <dd className="min-w-0 break-words text-bronze">{children || <span className="text-bronze/35">—</span>}</dd>
    </div>
  )
}

export default function EnquiryDetail() {
  const { id } = useParams()
  const db = useDB()
  const { user, can } = useAuth()
  const toast = useToast()
  const nav = useNavigate()
  const { ask, dialog } = useConfirm()
  const e = db.enquiries.find((x) => x.id === id)
  const [note, setNote] = useState('')
  const [q, setQ] = useState({ amount: '', date: '', note: '' })

  useEffect(() => {
    if (e) setQ({ amount: e.quotationAmount?.toString() ?? '', date: e.quotationDate, note: e.quotationNote })
    // reset the quotation form only when switching enquiries
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [e?.id])

  if (!e) {
    return (
      <Card><p className="py-8 text-center text-sm text-bronze/70">Enquiry not found. <Link to="/admin/enquiries" className="text-gold underline">Back to enquiries</Link></p></Card>
    )
  }

  const actor = user?.name ?? 'Admin'
  const canEdit = can('enquiries.edit')
  const staffName = (sid: string) => db.staff.find((s) => s.id === sid)?.name ?? 'Unassigned'
  const customer = db.customers.find((c) => c.id === e.customerId)
  const previous = db.enquiries.filter((x) => x.customerId === e.customerId && x.id !== e.id).length
  const today = todayStr()

  const setStatus = (status: EnquiryStatus) => {
    patchEnquiry(e.id, { status }, actor, `Status changed: ${e.status} → ${status}`)
    toast(`Status set to ${status}`)
  }
  const setAssign = (to: string) => {
    patchEnquiry(e.id, { assignedTo: to }, actor, to ? `Assigned to ${staffName(to)}` : 'Unassigned')
    toast(to ? `Assigned to ${staffName(to)}` : 'Unassigned')
  }
  const setFollow = (v: string) => {
    patchEnquiry(e.id, { followUp: v }, actor, v ? `Follow-up set for ${fmtDate(v)}` : 'Follow-up cleared')
    toast(v ? 'Follow-up date saved' : 'Follow-up cleared')
  }
  const saveQuote = () => {
    const amount = q.amount.trim() === '' ? null : Number(q.amount)
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) return toast('Enter a valid amount', 'err')
    patchEnquiry(e.id, { quotationAmount: amount, quotationDate: q.date, quotationNote: q.note.trim() }, actor, amount === null ? 'Quotation cleared' : `Quotation recorded: ${fmtINR(amount)}`)
    toast('Quotation saved')
  }
  const addNote = () => {
    if (!note.trim()) return
    addEnquiryNote(e.id, note.trim(), actor)
    setNote('')
    toast('Note added')
  }

  const ctl = 'field !py-2.5 text-sm'

  return (
    <>
      {dialog}
      <Link to="/admin/enquiries" className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-dark"><ArrowLeft size={16} />All enquiries</Link>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2"><h1 className="text-3xl sm:text-4xl">{e.id}</h1><StatusBadge status={e.status} />{previous > 0 && <Pill tone="gold"><Repeat size={11} />Repeat customer</Pill>}</div>
          <p className="mt-1 text-sm text-bronze/60">Received {fmtDate(e.createdAt, true)} · {e.source}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={custWa(e.phone, e.name, e.id)} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-gold/50 bg-white px-3 text-xs font-semibold text-gold-dark hover:bg-gold-soft/50"><MessageCircle size={14} />WhatsApp</a>
          <a href={`tel:${e.phone}`} className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-gold/50 bg-white px-3 text-xs font-semibold text-gold-dark hover:bg-gold-soft/50"><Phone size={14} />Call</a>
          {e.email && <a href={`mailto:${e.email}`} className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-gold/50 bg-white px-3 text-xs font-semibold text-gold-dark hover:bg-gold-soft/50"><Mail size={14} />Email</a>}
          {can('enquiries.delete') && <Button size="sm" variant="ghost" className="!text-rose-700 hover:!bg-rose-50" onClick={() => ask('Delete enquiry?', `${e.id} from ${e.name} will be permanently removed.`, () => { deleteEnquiry(e.id); toast('Enquiry deleted'); nav('/admin/enquiries') })}><Trash2 size={14} />Delete</Button>}
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_24rem]">
        {/* left: details */}
        <div className="space-y-5">
          <Card title="Customer">
            <dl className="divide-y divide-mist">
              <Row label="Name"><span className="inline-flex items-center gap-1.5"><User size={14} className="text-gold" />{customer ? <Link to={`/admin/customers/${customer.id}`} className="font-medium text-gold-dark hover:underline">{e.name}</Link> : e.name}</span></Row>
              <Row label="Phone"><a href={`tel:${e.phone}`} className="hover:text-gold">{e.phone}</a></Row>
              <Row label="Email">{e.email && <a href={`mailto:${e.email}`} className="hover:text-gold">{e.email}</a>}</Row>
              <Row label="Company">{e.company && <span className="inline-flex items-center gap-1.5"><Building2 size={14} className="text-gold" />{e.company}</span>}</Row>
              <Row label="Location"><span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-gold" />{e.location}</span></Row>
            </dl>
          </Card>

          <Card title="Requirement">
            <dl className="divide-y divide-mist">
              <Row label="Enquiry type">{e.enquiryType}</Row>
              <Row label="Product category">{e.category}</Row>
              <Row label="Selected product">{e.product}</Row>
              <Row label="Quantity">{e.quantity}</Row>
              <Row label="Dimensions">{e.dimensions}</Row>
              <Row label="Finish">{e.finish}</Row>
              <Row label="Application">{e.application}</Row>
              <Row label="Project description"><span className="whitespace-pre-wrap">{e.description}</span></Row>
            </dl>
          </Card>

          <Card title={`Uploaded files (${e.files.length})`}>
            {e.files.length === 0 ? <p className="text-sm text-bronze/55">No reference files were uploaded.</p> : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {e.files.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 rounded-xl border border-mist p-3">
                    {f.dataUrl ? <a href={f.dataUrl} download={f.name} target="_blank" rel="noreferrer"><img src={f.dataUrl} alt={f.name} className="h-16 w-16 rounded-lg object-cover" /></a> : <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-gold-soft/60 text-gold"><FileText size={24} /></span>}
                    <div className="min-w-0 text-sm"><p className="truncate font-medium">{f.name}</p><p className="text-xs text-bronze/55">{(f.size / 1024).toFixed(0)} KB{!f.dataUrl && ' · stored on server once backend is connected'}</p></div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Internal notes">
            {canEdit && (
              <div className="mb-4 flex flex-col gap-2 sm:flex-row">
                <textarea className="field min-h-20 flex-1 resize-y" rows={2} placeholder="Add a private note (never visible to the customer)…" value={note} onChange={(x) => setNote(x.target.value)} />
                <Button onClick={addNote} disabled={!note.trim()} className="sm:self-end">Add note</Button>
              </div>
            )}
            {e.notes.length === 0 ? <p className="text-sm text-bronze/55">No notes yet.</p> : (
              <ul className="space-y-3">{e.notes.map((n) => (
                <li key={n.id} className="rounded-xl bg-cream p-3 text-sm"><p className="whitespace-pre-wrap">{n.text}</p><p className="mt-1.5 text-[11px] text-bronze/55">{n.by} · {fmtDate(n.at, true)}</p></li>
              ))}</ul>
            )}
          </Card>
        </div>

        {/* right: workflow */}
        <div className="space-y-5">
          <Card title="Manage">
            <div className="space-y-4">
              <Field label="Status">
                <select className={ctl} disabled={!canEdit} value={e.status} onChange={(x) => setStatus(x.target.value as EnquiryStatus)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              </Field>
              <Field label="Assigned to">
                <select className={ctl} disabled={!can('enquiries.assign')} value={e.assignedTo} onChange={(x) => setAssign(x.target.value)}>
                  <option value="">Unassigned</option>
                  {db.staff.filter((s) => s.active || s.id === e.assignedTo).map((s) => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
                </select>
              </Field>
              <Field label="Follow-up date" hint={e.followUp && !isClosed(e.status) && e.followUp < today ? 'This follow-up is overdue.' : undefined}>
                <div className="flex gap-2">
                  <input type="date" className={ctl} disabled={!canEdit} value={e.followUp} onChange={(x) => setFollow(x.target.value)} />
                  {e.followUp && canEdit && <Button variant="outline" size="sm" className="self-stretch" onClick={() => setFollow('')}>Clear</Button>}
                </div>
              </Field>
            </div>
          </Card>

          <Card title="Quotation">
            <div className="space-y-4">
              <Field label="Amount (₹)"><input className={ctl} inputMode="numeric" disabled={!canEdit} value={q.amount} onChange={(x) => setQ({ ...q, amount: x.target.value.replace(/[^\d.]/g, '') })} placeholder="e.g. 450000" /></Field>
              <Field label="Quotation date"><input type="date" className={ctl} disabled={!canEdit} value={q.date} onChange={(x) => setQ({ ...q, date: x.target.value })} /></Field>
              <Field label="Details"><textarea className={`${ctl} resize-y`} rows={3} disabled={!canEdit} value={q.note} onChange={(x) => setQ({ ...q, note: x.target.value })} placeholder="Rate, validity, terms…" /></Field>
              {canEdit && <Button className="w-full" onClick={saveQuote}>Save quotation</Button>}
              {e.quotationAmount != null && <p className="text-center text-xs text-bronze/60">Recorded: <b className="text-gold-dark">{fmtINR(e.quotationAmount)}</b></p>}
            </div>
          </Card>

          <Card title="Activity">
            <ol className="relative space-y-4 border-l border-mist pl-4">
              {e.history.map((h, i) => (
                <li key={i} className="relative text-sm"><i className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" /><p>{h.text}</p><p className="text-[11px] text-bronze/55">{h.by} · {fmtDate(h.at, true)}</p></li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  )
}
