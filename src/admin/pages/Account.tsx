import { useState, type FormEvent } from 'react'
import { PASSWORD_HELP, useAuth } from '../auth'
import { update } from '../store'
import { Button, Card, Field, PageHeader, useToast } from '../ui'

export default function Account() {
  const { user, changePassword } = useAuth()
  const toast = useToast()
  const [name, setName] = useState(user?.name ?? '')
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  if (!user) return null

  async function pw(e: FormEvent) {
    e.preventDefault()
    setErr('')
    if (next !== confirm) return setErr('The new passwords do not match.')
    setBusy(true)
    const r = await changePassword(cur, next)
    setBusy(false)
    if (r) return setErr(r)
    setCur(''); setNext(''); setConfirm('')
    toast('Password changed')
  }

  return (
    <>
      <PageHeader title="My account" subtitle={`${user.email} · ${user.role}`} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Profile">
          <div className="space-y-4">
            <Field label="Display name"><input className="field" value={name} onChange={(e) => setName(e.target.value)} /></Field>
            <Button disabled={!name.trim() || name.trim() === user.name} onClick={() => { update((d) => { const s = d.staff.find((x) => x.id === user.id); if (s) s.name = name.trim() }); toast('Profile updated') }}>Save</Button>
          </div>
        </Card>
        <Card title="Change password">
          <form onSubmit={pw} className="space-y-4">
            {err && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{err}</p>}
            <Field label="Current password"><input className="field" type="password" autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} /></Field>
            <Field label="New password" hint={PASSWORD_HELP}><input className="field" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} /></Field>
            <Field label="Confirm new password"><input className="field" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
            <Button type="submit" disabled={busy || !cur || !next || !confirm}>Update password</Button>
          </form>
        </Card>
      </div>
      <p className="mt-5 text-xs text-bronze/55">Sessions end after 30 minutes of inactivity, or 8 hours in total.</p>
    </>
  )
}
