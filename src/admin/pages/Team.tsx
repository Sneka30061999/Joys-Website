import { useState } from 'react'
import { Pencil, ShieldCheck } from 'lucide-react'
import { hashPassword, newSalt, passwordOk, PASSWORD_HELP, useAuth } from '../auth'
import { uid, update, useDB } from '../store'
import { AddButton, Button, Card, Field, Modal, PageHeader, Pill, Toggle, useToast } from '../ui'
import { fmtDate } from '../lib'
import { EMAIL_RE } from '../../lib/utils'
import type { Role, Staff } from '../types'

const ROLE_HELP: Record<Role, string> = {
  admin: 'Full access, including team and settings.',
  manager: 'Enquiries, customers, products, projects, reports & exports.',
  staff: 'Work on enquiries and customers only.',
}

function StaffForm({ initial, onClose }: { initial: Staff | null; onClose: () => void }) {
  const db = useDB()
  const { user } = useAuth()
  const toast = useToast()
  const [f, setF] = useState({ name: initial?.name ?? '', email: initial?.email ?? '', role: (initial?.role ?? 'staff') as Role, active: initial?.active ?? true, password: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const self = initial?.id === user?.id

  async function save() {
    const x: Record<string, string> = {}
    if (!f.name.trim()) x.name = 'Name is required.'
    if (!EMAIL_RE.test(f.email.trim())) x.email = 'Enter a valid email.'
    if (db.staff.some((s) => s.id !== initial?.id && s.email.toLowerCase() === f.email.trim().toLowerCase())) x.email = 'This email is already in use.'
    if (!initial && !passwordOk(f.password)) x.password = PASSWORD_HELP
    if (initial && f.password && !passwordOk(f.password)) x.password = PASSWORD_HELP
    const admins = db.staff.filter((s) => s.role === 'admin' && s.active && s.id !== initial?.id).length
    if (initial && initial.role === 'admin' && (f.role !== 'admin' || !f.active) && admins === 0) x.role = 'At least one active admin is required.'
    setErr(x)
    if (Object.keys(x).length) return
    setBusy(true)
    const salt = newSalt()
    const hash = f.password ? await hashPassword(f.password, salt) : ''
    update((d) => {
      if (initial) {
        const s = d.staff.find((o) => o.id === initial.id)!
        Object.assign(s, { name: f.name.trim(), email: f.email.trim(), role: f.role, active: f.active })
        if (hash) { s.salt = salt; s.passwordHash = hash }
      } else {
        d.staff.push({ id: uid('st'), name: f.name.trim(), email: f.email.trim(), role: f.role, active: f.active, salt, passwordHash: hash, createdAt: new Date().toISOString() })
      }
    })
    setBusy(false)
    toast(initial ? 'Team member updated' : 'Team member added')
    onClose()
  }

  return (
    <Modal open onClose={onClose} title={initial ? 'Edit team member' : 'Add team member'} footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button disabled={busy} onClick={() => void save()}>{initial ? 'Save' : 'Add member'}</Button></>}>
      <div className="space-y-4">
        <Field label="Full name" error={err.name}><input className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <Field label="Email (login)" error={err.email}><input className="field" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
        <Field label="Role" hint={ROLE_HELP[f.role]} error={err.role}>
          <select className="field" disabled={self} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })}><option value="admin">Admin</option><option value="manager">Manager</option><option value="staff">Staff</option></select>
        </Field>
        <Field label={initial ? 'Set new password (optional)' : 'Temporary password'} hint={PASSWORD_HELP} error={err.password}><input className="field" type="password" autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></Field>
        <label className="flex items-center gap-3 text-sm"><Toggle checked={f.active} disabled={self} onChange={(active) => setF({ ...f, active })} label="Account active" />Account active</label>
      </div>
    </Modal>
  )
}

export default function Team() {
  const db = useDB()
  const [editing, setEditing] = useState<Staff | 'new' | null>(null)
  const { user } = useAuth()
  const roleTone = { admin: 'gold', manager: 'green', staff: 'gray' } as const

  return (
    <>
      {editing && <StaffForm initial={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
      <PageHeader title="Team" subtitle="Staff accounts and what they can access." actions={<AddButton onClick={() => setEditing('new')}>Add member</AddButton>} />
      <Card pad={false}>
        <ul className="divide-y divide-mist">
          {db.staff.map((s) => (
            <li key={s.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-soft font-display text-xl font-bold text-gold-dark">{s.name.charAt(0)}</span>
                <div className="min-w-0"><p className="truncate font-semibold">{s.name}{s.id === user?.id && <span className="ml-2 text-xs font-normal text-bronze/50">(you)</span>}</p><p className="truncate text-xs text-bronze/60">{s.email} · since {fmtDate(s.createdAt)}</p></div>
              </div>
              <div className="flex items-center gap-2 sm:shrink-0">
                <Pill tone={roleTone[s.role]}><ShieldCheck size={11} />{s.role}</Pill>
                {!s.active && <Pill tone="red">Inactive</Pill>}
                <Button size="sm" variant="outline" onClick={() => setEditing(s)}><Pencil size={13} />Edit</Button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Role permissions" className="mt-5">
        <dl className="grid gap-4 sm:grid-cols-3">{(['admin', 'manager', 'staff'] as Role[]).map((r) => <div key={r}><dt className="text-sm font-semibold capitalize text-gold-dark">{r}</dt><dd className="mt-1 text-xs leading-relaxed text-bronze/65">{ROLE_HELP[r]}</dd></div>)}</dl>
      </Card>
    </>
  )
}
