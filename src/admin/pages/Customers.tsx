import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Repeat, Search } from 'lucide-react'
import { phoneKey, useDB } from '../store'
import { Card, Empty, PageHeader, Pagination, Pill } from '../ui'
import { fmtDate } from '../lib'

const PAGE = 15

export default function Customers() {
  const db = useDB()
  const [q, setQ] = useState('')
  const [repeatOnly, setRepeatOnly] = useState(false)
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    const digits = s.replace(/\D/g, '')
    return db.customers
      .map((c) => {
        const list = db.enquiries.filter((e) => e.customerId === c.id)
        return { c, count: list.length, last: list.reduce((m, e) => (e.createdAt > m ? e.createdAt : m), '') }
      })
      .filter(({ c, count }) => {
        if (repeatOnly && count < 2) return false
        if (!s) return true
        return c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.company.toLowerCase().includes(s) || (digits.length >= 3 && phoneKey(c.phone).includes(digits.slice(-10)))
      })
      .sort((a, b) => b.last.localeCompare(a.last))
  }, [db.customers, db.enquiries, q, repeatOnly])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const p = Math.min(page, pages)
  const view = rows.slice((p - 1) * PAGE, p * PAGE)

  return (
    <>
      <PageHeader title="Customers" subtitle="Everyone who has enquired, with their full history." />
      <Card className="mb-4" pad={false}>
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search customers</span>
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
            <input className="field !pl-10" placeholder="Search by name, phone or email…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} />
          </label>
          <label className="flex items-center gap-2 text-sm text-bronze/75"><input type="checkbox" className="h-4 w-4 accent-gold" checked={repeatOnly} onChange={(e) => { setRepeatOnly(e.target.checked); setPage(1) }} />Repeat customers only</label>
        </div>
      </Card>

      <Card pad={false}>
        {view.length === 0 ? <Empty title="No customers found" /> : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-mist bg-cream/70 text-[11px] uppercase tracking-wider text-gold-dark"><tr><th className="px-4 py-3">Customer</th><th className="px-3 py-3">Contact</th><th className="px-3 py-3">Location</th><th className="px-3 py-3 text-center">Enquiries</th><th className="px-4 py-3">Last enquiry</th></tr></thead>
                <tbody className="divide-y divide-mist">
                  {view.map(({ c, count, last }) => (
                    <tr key={c.id} className="hover:bg-gold-soft/25">
                      <td className="px-4 py-3"><Link to={`/admin/customers/${c.id}`} className="font-semibold text-gold-dark hover:underline">{c.name}</Link>{c.company && <div className="text-xs text-bronze/55">{c.company}</div>}</td>
                      <td className="px-3 py-3"><div>{c.phone}</div><div className="text-xs text-bronze/55">{c.email}</div></td>
                      <td className="px-3 py-3">{c.location}</td>
                      <td className="px-3 py-3 text-center"><span className="font-semibold">{count}</span> {count > 1 && <Pill tone="gold"><Repeat size={10} />Repeat</Pill>}</td>
                      <td className="px-4 py-3 text-xs">{fmtDate(last)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4 md:hidden">
              {view.map(({ c, count, last }) => (
                <li key={c.id}>
                  <Link to={`/admin/customers/${c.id}`} className="block h-full rounded-xl border border-mist bg-white p-4 hover:border-gold/50">
                    <div className="flex items-start justify-between gap-2"><p className="font-semibold text-gold-dark">{c.name}</p>{count > 1 && <Pill tone="gold"><Repeat size={10} />Repeat</Pill>}</div>
                    {c.company && <p className="text-xs text-bronze/55">{c.company}</p>}
                    <p className="mt-2 text-sm">{c.phone}</p><p className="truncate text-xs text-bronze/60">{c.email || '—'} · {c.location}</p>
                    <p className="mt-2 text-[11px] text-bronze/55">{count} enquir{count === 1 ? 'y' : 'ies'} · last {fmtDate(last)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <Pagination page={p} pages={pages} total={rows.length} onPage={setPage} />
      </Card>
    </>
  )
}
