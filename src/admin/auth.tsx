/**
 * Admin authentication & session handling.
 *
 * ⚠️ This is CLIENT-SIDE ONLY (demo). Anyone with browser dev-tools can bypass it, so it protects
 * nothing real. Before going live, move login, password reset, sessions and role checks to a backend
 * (e.g. Supabase / Firebase Auth / your own API) and keep this module's interface.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getDB, uid, update, useDB } from './store'
import { can as canRole, type Permission, type Staff } from './types'

const SESSION_KEY = 'jmg_admin_session'
const LOCK_KEY = 'jmg_admin_lock'
const IDLE_MS = 30 * 60 * 1000 // sign out after 30 minutes of inactivity
const MAX_MS = 8 * 60 * 60 * 1000 // …and never keep a session longer than 8 hours
const MAX_ATTEMPTS = 5
const LOCK_MS = 5 * 60 * 1000

interface Session {
  staffId: string
  started: number
  lastActive: number
}

export const PASSWORD_HELP = 'At least 8 characters with upper-case, lower-case and a number.'
export const passwordOk = (p: string) => p.length >= 8 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p)

async function sha256(text: string) {
  if (!globalThis.crypto?.subtle) throw new Error('Secure context required – open the site over HTTPS.')
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
export const hashPassword = (password: string, salt: string) => sha256(`${salt}:${password}`)
export const newSalt = () => uid('salt')

function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}
function writeSession(s: Session | null, remember = false) {
  try {
    sessionStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(SESSION_KEY)
    if (s) (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(s))
  } catch { /* ignore */ }
}
const sessionValid = (s: Session | null) => !!s && Date.now() - s.lastActive < IDLE_MS && Date.now() - s.started < MAX_MS

interface AuthCtx {
  user: Staff | null
  ready: boolean
  login: (email: string, password: string, remember: boolean) => Promise<string | null>
  logout: (reason?: string) => void
  can: (p: Permission) => boolean
  requestReset: (email: string) => Promise<string | null>
  completeReset: (email: string, code: string, password: string) => Promise<string | null>
  changePassword: (current: string, next: string) => Promise<string | null>
  notice: string
  clearNotice: () => void
}

const Ctx = createContext<AuthCtx | null>(null)
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth outside AuthProvider')
  return c
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const db = useDB()
  const [session, setSession] = useState<Session | null>(() => (sessionValid(readSession()) ? readSession() : null))
  const [notice, setNotice] = useState('')

  const user = useMemo(() => {
    const s = db.staff.find((x) => x.id === session?.staffId)
    return s && s.active ? s : null
  }, [db.staff, session])

  const logout = useCallback((reason = '') => {
    writeSession(null)
    setSession(null)
    setNotice(reason)
  }, [])

  // idle / absolute timeout + keep-alive on user activity
  useEffect(() => {
    if (!session) return
    const remember = !!localStorage.getItem(SESSION_KEY)
    let last = 0
    const touch = () => {
      const now = Date.now()
      if (now - last < 15000) return
      last = now
      setSession((cur) => {
        if (!cur) return cur
        const next = { ...cur, lastActive: now }
        writeSession(next, remember)
        return next
      })
    }
    const evs = ['pointerdown', 'keydown', 'scroll'] as const
    evs.forEach((e) => window.addEventListener(e, touch, { passive: true }))
    const timer = setInterval(() => {
      const cur = readSession()
      if (!sessionValid(cur)) logout('Your session expired. Please sign in again.')
    }, 20000)
    return () => {
      evs.forEach((e) => window.removeEventListener(e, touch))
      clearInterval(timer)
    }
  }, [session, logout])

  // deactivated while signed in → kick out
  useEffect(() => {
    if (session && !user) logout('This account is no longer active.')
  }, [session, user, logout])

  const login: AuthCtx['login'] = useCallback(async (email, password, remember) => {
    const lock = JSON.parse(localStorage.getItem(LOCK_KEY) ?? '{"n":0,"until":0}') as { n: number; until: number }
    if (lock.until > Date.now()) return `Too many attempts. Try again in ${Math.ceil((lock.until - Date.now()) / 60000)} minute(s).`
    const staff = getDB().staff.find((s) => s.email.toLowerCase() === email.trim().toLowerCase())
    let ok = false
    try {
      ok = !!staff && staff.active && (await hashPassword(password, staff.salt)) === staff.passwordHash
    } catch (e) {
      return (e as Error).message
    }
    if (!ok) {
      const n = lock.n + 1
      localStorage.setItem(LOCK_KEY, JSON.stringify({ n: n >= MAX_ATTEMPTS ? 0 : n, until: n >= MAX_ATTEMPTS ? Date.now() + LOCK_MS : 0 }))
      return 'Incorrect email or password.'
    }
    localStorage.removeItem(LOCK_KEY)
    const s: Session = { staffId: staff!.id, started: Date.now(), lastActive: Date.now() }
    writeSession(s, remember)
    setNotice('')
    setSession(s)
    return null
  }, [])

  /** Demo: the reset code is returned to the UI (shown on screen). In production email it instead. */
  const requestReset: AuthCtx['requestReset'] = useCallback(async (email) => {
    const staff = getDB().staff.find((s) => s.email.toLowerCase() === email.trim().toLowerCase() && s.active)
    if (!staff) return null // don't reveal whether an account exists
    const code = `${Math.floor(100000 + Math.random() * 900000)}`
    const salt = newSalt()
    const codeHash = await sha256(`${salt}:${code}`)
    update((d) => {
      d.resets = d.resets.filter((r) => r.email !== staff.email)
      d.resets.push({ email: staff.email, codeHash, salt, expires: Date.now() + 15 * 60000 })
    })
    return code
  }, [])

  const completeReset: AuthCtx['completeReset'] = useCallback(async (email, code, password) => {
    if (!passwordOk(password)) return PASSWORD_HELP
    const key = email.trim().toLowerCase()
    const r = getDB().resets.find((x) => x.email.toLowerCase() === key)
    if (!r || r.expires < Date.now() || (await sha256(`${r.salt}:${code.trim()}`)) !== r.codeHash) return 'That code is invalid or has expired.'
    const salt = newSalt()
    const hash = await hashPassword(password, salt)
    update((d) => {
      const s = d.staff.find((x) => x.email.toLowerCase() === key)
      if (s) { s.salt = salt; s.passwordHash = hash }
      d.resets = d.resets.filter((x) => x.email.toLowerCase() !== key)
    })
    return null
  }, [])

  const changePassword: AuthCtx['changePassword'] = useCallback(async (current, next) => {
    if (!user) return 'Not signed in.'
    if ((await hashPassword(current, user.salt)) !== user.passwordHash) return 'Current password is incorrect.'
    if (!passwordOk(next)) return PASSWORD_HELP
    const salt = newSalt()
    const hash = await hashPassword(next, salt)
    update((d) => {
      const s = d.staff.find((x) => x.id === user.id)
      if (s) { s.salt = salt; s.passwordHash = hash }
    })
    return null
  }, [user])

  const value = useMemo<AuthCtx>(
    () => ({ user, ready: true, login, logout, can: (p) => canRole(user?.role, p), requestReset, completeReset, changePassword, notice, clearNotice: () => setNotice('') }),
    [user, login, logout, requestReset, completeReset, changePassword, notice],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
