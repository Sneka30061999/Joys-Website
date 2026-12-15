import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { PASSWORD_HELP, useAuth } from '../auth'
import { useDB } from '../store'
import { Field } from '../ui'
import { AuthFrame } from './Login'

export default function ForgotPassword() {
  const { requestReset, completeReset } = useAuth()
  const { settings } = useDB()
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [demoCode, setDemoCode] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function request(e: FormEvent) {
    e.preventDefault()
    setBusy(true); setError('')
    try { setDemoCode(await requestReset(email)) } catch (x) { setError((x as Error).message); setBusy(false); return }
    setBusy(false)
    setStep('reset')
  }
  async function reset(e: FormEvent) {
    e.preventDefault()
    setBusy(true); setError('')
    const err = await completeReset(email, code, password)
    setBusy(false)
    if (err) setError(err)
    else setStep('done')
  }

  return (
    <AuthFrame title="Reset password" subtitle={step === 'request' ? 'We’ll send a 6-digit code to your email.' : step === 'reset' ? 'Enter the code and choose a new password.' : 'All set.'}>
      {step === 'request' && (
        <form onSubmit={request} className="space-y-4">
          {error && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
          <Field label="Account email"><input className="field" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <button disabled={busy || !email} className="btn-gold w-full disabled:opacity-60">{busy && <Loader2 size={18} className="animate-spin" />}Send reset code</button>
        </form>
      )}
      {step === 'reset' && (
        <form onSubmit={reset} className="space-y-4">
          <p className="rounded-xl bg-gold-soft/50 px-4 py-3 text-sm text-bronze/80">If <b>{email}</b> belongs to an active account, a code has been sent. It expires in 15 minutes.</p>
          {settings.demoMode && demoCode && <p className="rounded-xl border border-dashed border-gold/50 px-4 py-3 text-sm text-bronze/80">Demo mode – no email server is connected, so your code is: <b className="font-mono text-lg tracking-widest text-gold-dark">{demoCode}</b></p>}
          {error && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
          <Field label="6-digit code"><input className="field tracking-[0.4em]" inputMode="numeric" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="New password" hint={PASSWORD_HELP}><input className="field" type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          <button disabled={busy || code.length < 6 || !password} className="btn-gold w-full disabled:opacity-60">{busy && <Loader2 size={18} className="animate-spin" />}Update password</button>
        </form>
      )}
      {step === 'done' && (
        <div className="text-center">
          <CheckCircle2 className="mx-auto text-emerald-600" size={44} />
          <p className="mt-3 text-sm text-bronze/75">Your password has been updated.</p>
          <Link to="/admin/login" className="btn-gold mt-5 w-full">Back to sign in</Link>
        </div>
      )}
      {step !== 'done' && <p className="mt-5 text-center text-sm"><Link to="/admin/login" className="text-gold hover:text-gold-dark">← Back to sign in</Link></p>}
    </AuthFrame>
  )
}
