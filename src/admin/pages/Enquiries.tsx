import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Download, FileSpreadsheet, Paperclip, RotateCcw, Search } from 'lucide-react'
import { todayStr, useDB } from '../store'
import { useAuth } from '../auth'
import { Button, Card, Empty, Pagination, PageHeader, StatusBadge } from '../ui'
import { exportEnquiries, fmtDate, isClosed } from '../lib'
import { SOURCES, STATUSES } from '../types'
import { CATEGORIES } from '../../data/products'

const PAGE = 15

export default function Enquiries() {
  const db = useDB()
  const { can } = useAuth()
  const [sp, setSp] = useSearchParams()
  const g = (k: string) => sp.get(k) ?? ''
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp)
    if (v) n.set(k, v); else n.delete(k)
    if (k !== 'page') n.delete('page')
    setSp(n, { replace: true })
  }
  const today = todayStr()
  const staffName = (id: string) => db.staff.find((s) => s.id === id)?.name ?? ''
  const locations = useMemo(() => [...new Set(db.enquiries.map((e) => e.location).filter(Boolean))].sort(), [db.enquiries])

  const rows = useMemo(() => {
    const q = g('q').trim().toLowerCase()
    const from = g('from'), to = g('to')
    return db.enquiries.filter((e) => {
      if (g('status') && e.status !== g('status')) return false
      if (g('category') && e.category !== g('category')) return false
      if (g('location') && e.location !== g('location')) return false
      if (g('source') && e.source !== g('source')) return false
      if (g('assigned') === 'none' ? e.assignedTo : g('assigned') && e.assignedTo !== g('assigned')) return false
      if (g('followup') === 'pending' && !(e.followUp && !isClosed(e.status))) return false
      if (g('followup') === 'overdue' && !(e.followUp && e.followUp < today && !isClosed(e.status))) return false
      if (from && e.createdAt.slice(0, 10) < from) return false
      if (to && e.createdAt.slice(0, 10) > to) return false
      if (q && ![e.id, e.name, e.phone, e.email, e.company, e.product, e.location].join(' ').toLowerCase().includes(q)) return false
      return true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db.enquiries, sp, today])

  const page = Math.max(1, Number(g('page')) || 1)
  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const view = rows.slice((Math.min(page, pages) - 1) * PAGE, Math.min(page, pages) * PAGE)
  const active = ['q', 'status', 'category', 'location', 'source', 'assigned', 'followup', 'from', 'to'].some(g)

  const sel = 'field !py-2.5 !text-xs'

  return (
    <>
      <PageHeader
        title="Enquiries"
        subtitle="Search, filter and follow up every lead."
        actions={can('enquiries.export') && (
          <>
            <Button variant="outline" disabled={!rows.length} onClick={() => exportEnquiries(rows, staffName, 'csv')}><Download size={16} />CSV</Button>
            <Button variant="outline" disabled={!rows.length} onClick={() => exportEnquiries(rows, staffName, 'xls')}><FileSpreadsheet size={16} />Excel</Button>
          </>
        )}
      />

      <Card className="mb-4" pad={false}>
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          <label className="relative sm:col-span-2 lg:col-span-4 xl:col-span-2">
            <span className="sr-only">Search enquiries</span>
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
            <input className="field !pl-10" placeholder="Search ID, name, phone, email, company, product…" value={g('q')} onChange={(e) => set('q', e.target.value)} />
          </label>
          <select aria-label="Status" className={sel} value={g('status')} onChange={(e) => set('status', e.target.value)}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          <select aria-label="Product category" className={sel} value={g('category')} onChange={(e) => set('category', e.target.value)}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}</select>
          <select aria-label="Location" className={sel} value={g('location')} onChange={(e) => set('location', e.target.value)}><option value="">All locations</option>{locations.map((l) => <option key={l}>{l}</option>)}</select>
          <select aria-label="Source" className={sel} value={g('source')} onChange={(e) => set('source', e.target.value)}><option value="">All sources</option>{SOURCES.map((s) => <option key={s}>{s}</option>)}</select>
          <select aria-label="Assigned to" className={sel} value={g('assigned')} onChange={(e) => set('assigned', e.target.value)}><option value="">Anyone</option><option value="none">Unassigned</option>{db.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
          <select aria-label="Follow-up" className={sel} value={g('followup')} onChange={(e) => set('followup', e.target.value)}><option value="">Any follow-up</option><option value="pending">Pending follow-ups</option><option value="overdue">Overdue</option></select>
          <label className="flex items-center gap-2 text-xs text-bronze/65"><span className="w-9 shrink-0">From</span><input type="date" className={`${sel} flex-1`} value={g('from')} onChange={(e) => set('from', e.target.value)} /></label>
          <label className="flex items-center gap-2 text-xs text-bronze/65"><span className="w-9 shrink-0">To</span><input type="date" className={`${sel} flex-1`} value={g('to')} onChange={(e) => set('to', e.target.value)} /></label>
          {active && <Button variant="ghost" size="sm" className="self-center justify-self-start" onClick={() => setSp({}, { replace: true })}><RotateCcw size={14} />Clear filters</Button>}
        </div>
      </Card>

      <Card pad={false}>
        {view.length === 0 ? <Empty title="No enquiries found" hint={active ? 'Try clearing some filters.' : 'New website enquiries will appear here.'} /> : (
          <>
            {/* desktop table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-mist bg-cream/70 text-[11px] uppercase tracking-wider text-gold-dark">
                  <tr><th className="px-4 py-3">Enquiry</th><th className="px-3 py-3">Customer</th><th className="px-3 py-3">Product</th><th className="px-3 py-3">Location</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Assigned</th><th className="px-4 py-3">Follow-up</th></tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {view.map((e) => (
                    <tr key={e.id} className="hover:bg-gold-soft/25">
                      <td className="px-4 py-3"><Link to={`/admin/enquiries/${e.id}`} className="font-semibold text-gold-dark hover:underline">{e.id}</Link><div className="text-xs text-bronze/55">{fmtDate(e.createdAt)}</div></td>
                      <td className="px-3 py-3"><div className="font-medium">{e.name}{e.files.length > 0 && <Paperclip size={12} className="ml-1 inline text-gold" />}</div><div className="text-xs text-bronze/55">{e.phone}</div></td>
                      <td className="max-w-[14rem] px-3 py-3"><div className="truncate">{e.product || '—'}</div><div className="text-xs text-bronze/55">{e.category}{e.quantity && ` · ${e.quantity}`}</div></td>
                      <td className="px-3 py-3">{e.location}</td>
                      <td className="px-3 py-3"><StatusBadge status={e.status} /></td>
                      <td className="px-3 py-3 text-xs">{staffName(e.assignedTo) || <span className="text-bronze/40">Unassigned</span>}</td>
                      <td className="px-4 py-3 text-xs">{e.followUp ? <span className={!isClosed(e.status) && e.followUp < today ? 'font-semibold text-rose-700' : ''}>{fmtDate(e.followUp)}</span> : <span className="text-bronze/40">—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* mobile + tablet cards */}
            <ul className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4 lg:hidden">
              {view.map((e) => (
                <li key={e.id}>
                  <Link to={`/admin/enquiries/${e.id}`} className="block h-full rounded-xl border border-mist bg-white p-4 transition hover:border-gold/50 hover:bg-gold-soft/20">
                    <div className="flex items-start justify-between gap-2"><span className="text-sm font-semibold text-gold-dark">{e.id}</span><StatusBadge status={e.status} /></div>
                    <p className="mt-2 font-medium">{e.name}{e.files.length > 0 && <Paperclip size={12} className="ml-1 inline text-gold" />}</p>
                    <p className="text-xs text-bronze/60">{e.phone} · {e.location}</p>
                    <p className="mt-2 truncate text-sm text-bronze/80">{e.product || e.category}{e.quantity && ` · ${e.quantity}`}</p>
                    <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 text-[11px] text-bronze/55">
                      <span>{fmtDate(e.createdAt)}</span>
                      <span>{staffName(e.assignedTo) || 'Unassigned'}</span>
                      {e.followUp && <span className={!isClosed(e.status) && e.followUp < today ? 'font-semibold text-rose-700' : ''}>Follow-up {fmtDate(e.followUp)}</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <Pagination page={Math.min(page, pages)} pages={pages} total={rows.length} onPage={(p) => set('page', String(p))} />
      </Card>
    </>
  )
}
