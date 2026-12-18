import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, NavLink, Outlet, Route, Routes, useLocation, Link } from 'react-router-dom'
import { BarChart3, Boxes, Building2, ExternalLink, LayoutDashboard, LogOut, Menu, Inbox, Settings as Cog, ShieldCheck, UserCircle, Users, X } from 'lucide-react'
import Logo from '../components/Logo'
import { AuthProvider, useAuth } from './auth'
import { useDB } from './store'
import { ToastProvider } from './ui'
import type { Permission } from './types'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Enquiries = lazy(() => import('./pages/Enquiries'))
const EnquiryDetail = lazy(() => import('./pages/EnquiryDetail'))
const Customers = lazy(() => import('./pages/Customers'))
const CustomerDetail = lazy(() => import('./pages/CustomerDetail'))
const Products = lazy(() => import('./pages/Products'))
const Projects = lazy(() => import('./pages/Projects'))
const Reports = lazy(() => import('./pages/Reports'))
const Team = lazy(() => import('./pages/Team'))
const SettingsPage = lazy(() => import('./pages/Settings'))
const Account = lazy(() => import('./pages/Account'))

interface NavItem { to: string; label: string; icon: typeof Inbox; perm?: Permission; end?: boolean; badge?: 'new' }
const NAV: NavItem[] = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox, badge: 'new' },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/products', label: 'Products', icon: Boxes },
  { to: '/admin/projects', label: 'Projects', icon: Building2 },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3, perm: 'reports.view' },
  { to: '/admin/team', label: 'Team', icon: ShieldCheck, perm: 'team.manage' },
  { to: '/admin/settings', label: 'Settings', icon: Cog, perm: 'settings.manage' },
]

function Shell() {
  const { user, logout, can } = useAuth()
  const db = useDB()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  if (!user) return <Navigate to="/admin/login" replace state={{ from: pathname }} />

  const newCount = db.enquiries.filter((e) => e.status === 'New').length
  const items = NAV.filter((n) => !n.perm || can(n.perm))

  const nav = (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 [scrollbar-color:#735a37_transparent] [scrollbar-width:thin]" aria-label="Admin">
      {items.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${isActive ? 'bg-gold text-cream shadow' : 'text-cream/75 hover:bg-white/10 hover:text-cream'}`}
        >
          <n.icon size={18} className="shrink-0" />
          <span className="flex-1">{n.label}</span>
          {n.badge === 'new' && newCount > 0 && <span className="rounded-full bg-cream px-2 py-0.5 text-[11px] font-bold text-gold-dark">{newCount}</span>}
        </NavLink>
      ))}
    </nav>
  )

  const brand = (
    <div className="flex h-20 flex-col justify-center gap-1 border-b border-white/10 px-5">
      <Link to="/" aria-label="Joys Marbles & Granites – view website"><Logo light /></Link>
    </div>
  )

  const foot = (
    <div className="space-y-1 border-t border-white/10 p-3">
      <NavLink to="/admin/account" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-cream/80 hover:bg-white/10">
        <UserCircle size={18} className="shrink-0" />
        <span className="min-w-0"><span className="block truncate font-medium">{user.name}</span><span className="block text-[11px] capitalize text-cream/50">{user.role}</span></span>
      </NavLink>
      <Link to="/" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-cream/70 hover:bg-white/10"><ExternalLink size={18} className="shrink-0" />View website</Link>
      <button onClick={() => logout()} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-cream/70 hover:bg-white/10"><LogOut size={18} className="shrink-0" />Sign out</button>
    </div>
  )

  return (
    <div className="min-h-dvh bg-[#f6f3ec]">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-bronze lg:flex">{brand}{nav}{foot}</aside>

      {/* mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-mist bg-white/95 px-4 backdrop-blur lg:hidden">
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-xl border border-mist text-gold-dark"><Menu size={20} /></button>
        <Link to="/admin" className="flex min-w-0 flex-1 items-center gap-2" aria-label="Dashboard"><Logo className="scale-[0.8] origin-left" /><span className="rounded-full bg-gold-soft px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widest text-gold-dark">Admin</span></Link>
        <Link to="/admin/enquiries?status=New" className="relative grid h-10 w-10 place-items-center rounded-xl border border-mist text-gold-dark" aria-label={`${newCount} new enquiries`}>
          <Inbox size={18} />
          {newCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-cream">{newCount}</span>}
        </Link>
      </header>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-bronze/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[17rem] max-w-[85vw] flex-col bg-bronze shadow-2xl">
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-cream/80 hover:bg-white/10"><X size={18} /></button>
            {brand}{nav}{foot}
          </aside>
        </div>
      )}

      <main className="min-w-0 px-4 py-5 sm:px-6 sm:py-7 lg:ml-64 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1400px]">
          <Suspense fallback={<div className="py-24 text-center text-sm text-bronze/50" aria-busy="true">Loading…</div>}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  )
}

/** Hides a page from roles that lack the permission (the sidebar link is hidden too). */
function Guard({ perm, children }: { perm: Permission; children: React.ReactNode }) {
  const { can } = useAuth()
  if (!can(perm)) return <Navigate to="/admin" replace />
  return <>{children}</>
}

export default function AdminApp() {
  useEffect(() => {
    document.title = 'Admin | Joys Marbles & Granites'
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex,nofollow'
    document.head.appendChild(m)
    window.scrollTo(0, 0)
    return () => m.remove()
  }, [])

  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route element={<Shell />}>
            <Route index element={<Dashboard />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="enquiries/:id" element={<EnquiryDetail />} />
            <Route path="customers" element={<Customers />} />
            <Route path="customers/:id" element={<CustomerDetail />} />
            <Route path="products" element={<Products />} />
            <Route path="projects" element={<Projects />} />
            <Route path="reports" element={<Guard perm="reports.view"><Reports /></Guard>} />
            <Route path="team" element={<Guard perm="team.manage"><Team /></Guard>} />
            <Route path="settings" element={<Guard perm="settings.manage"><SettingsPage /></Guard>} />
            <Route path="account" element={<Account />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}
