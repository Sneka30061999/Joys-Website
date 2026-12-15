import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, BarChart3, Boxes, Eye, EyeOff, Inbox, Loader2, Lock } from 'lucide-react'
import Logo from '../../components/Logo'
import StoneSwatch from '../../components/StoneSwatch'
import { useAuth } from '../auth'
import { Field } from '../ui'

const HIGHLIGHTS = [
  { icon: Inbox, text: 'Every enquiry, tracked from first call to conversion' },
  { icon: Boxes, text: 'Update products and projects without a developer' },
  { icon: BarChart3, text: 'Live reports on leads, locations and sales' },
]

export function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {/* brand panel */}
      <aside className="relative isolate flex flex-col overflow-hidden bg-bronze px-6 py-7 text-cream sm:px-10 sm:py-9 lg:justify-between lg:px-14 lg:py-12">
        <div className="absolute inset-0 -z-10 opacity-40 mix-blend-soft-light"><StoneSwatch colour="Black" pattern="veined" seed={11} /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-bronze/70 via-bronze/85 to-[#120d09]" />
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-gold/25 blur-3xl" />

        <Logo light />

        <div className="mt-8 lg:mt-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">Admin Panel</p>
          <h2 className="mt-3 max-w-md font-display text-4xl font-semibold leading-[1.05] !text-cream sm:text-5xl lg:text-6xl">Run your stone business with clarity.</h2>
          <ul className="mt-8 hidden max-w-md space-y-4 sm:block">
            {HIGHLIGHTS.map(({ icon: I, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-cream/75">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold-light/30 bg-white/5 text-gold-light"><I size={15} /></span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 hidden text-xs text-cream/40 lg:block">© {new Date().getFullYear()} Joys Marbles &amp; Granites · Since 1998</p>
      </aside>

      {/* form panel */}
      <main className="flex flex-col justify-center bg-cream px-5 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-2 text-sm text-bronze/65 sm:text-base">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm"><Link to="/" className="inline-flex items-center gap-1.5 text-bronze/55 hover:text-gold"><ArrowLeft size={14} />Back to website</Link></p>
        </div>
      </main>
    </div>
  )
}

export default function Login() {
  const { user, login, notice, clearNotice } = useAuth()
  const nav = useNavigate()
  const loc = useLocation() as { state?: { from?: string } }
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={loc.state?.from?.startsWith('/admin') ? loc.state.from : '/admin'} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    clearNotice()
    const err = await login(email, password, remember)
    setBusy(false)
    if (err) setError(err)
    else nav(loc.state?.from?.startsWith('/admin') ? loc.state.from : '/admin', { replace: true })
  }

  return (
    <AuthFrame title="Welcome back" subtitle="Sign in to manage enquiries, products and projects.">
      <form onSubmit={submit} className="space-y-5" noValidate>
        {(notice || error) && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{error || notice}</p>}
        <Field label="Email">
          <input className="field" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@joysmarbles.com" />
        </Field>
        <Field label="Password">
          <span className="relative block">
            <input className="field pr-12" type={show ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-gold hover:bg-gold-soft/60">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </span>
        </Field>
        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-bronze/75"><input type="checkbox" className="h-4 w-4 accent-gold" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Keep me signed in</label>
          <Link to="/admin/forgot-password" className="font-medium text-gold hover:text-gold-dark">Forgot password?</Link>
        </div>
        <button type="submit" disabled={busy || !email || !password} className="btn-gold w-full disabled:opacity-60">{busy ? <Loader2 size={18} className="animate-spin" /> : <Lock size={16} />}Sign in</button>
      </form>
    </AuthFrame>
  )
}
