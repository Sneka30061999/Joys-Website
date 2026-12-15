import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AlarmClock, CheckCircle2, Inbox, PhoneCall, Send, Sparkles, XCircle, type LucideIcon } from 'lucide-react'
import { useDB, todayStr } from '../store'
import { useAuth } from '../auth'
import { BarChart, Card, Donut, Empty, HBars, PageHeader, StatusBadge } from '../ui'
import { STATUS_COLOUR, countBy, fmtDate, isClosed, lastMonths, monthKey, monthLabel } from '../lib'
import { STATUSES } from '../types'

function Stat({ label, value, icon: Icon, to, tone }: { label: string; value: number; icon: LucideIcon; to: string; tone: string }) {
  return (
    <Link to={to} className="group rounded-2xl border border-mist bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}><Icon size={18} /></span>
      </div>
      <p className="mt-3 font-display text-4xl font-bold leading-none text-gold-dark">{value}</p>
      <p className="mt-1.5 text-xs font-medium text-bronze/65">{label}</p>
    </Link>
  )
}

export default function Dashboard() {
  const db = useDB()
  const { user } = useAuth()
  const today = todayStr()

  const d = useMemo(() => {
    const e = db.enquiries
    const by = (s: string) => e.filter((x) => x.status === s).length
    const pending = e.filter((x) => x.followUp && !isClosed(x.status))
    // last 12 months, oldest → newest
    const months = lastMonths(12)
    const counts = countBy(e, (x) => monthKey(x.createdAt))
    return {
      total: e.length,
      isNew: by('New'), contacted: by('Contacted'), quoted: by('Quotation Sent'), converted: by('Converted'), lost: by('Lost'),
      pending,
      overdue: pending.filter((x) => x.followUp < today).length,
      monthly: months.map((m) => ({ label: monthLabel(m), value: counts.find((c) => c.label === m)?.value ?? 0 })),
      categories: countBy(e, (x) => x.category),
      locations: countBy(e, (x) => x.location),
      sources: countBy(e, (x) => x.source),
      statuses: STATUSES.map((s) => ({ label: s, value: by(s), colour: STATUS_COLOUR[s] })),
      recent: e.slice(0, 6),
      due: [...pending].sort((a, b) => a.followUp.localeCompare(b.followUp)).slice(0, 6),
    }
  }, [db.enquiries, today])

  const staffName = (id: string) => db.staff.find((s) => s.id === id)?.name ?? 'Unassigned'

  return (
    <>
      <PageHeader title={`Welcome, ${user?.name.split(' ')[0] ?? ''}`} subtitle="Here’s how your enquiries and leads are doing." />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        <Stat label="Total Enquiries" value={d.total} icon={Inbox} to="/admin/enquiries" tone="bg-gold-soft text-gold-dark" />
        <Stat label="New Enquiries" value={d.isNew} icon={Sparkles} to="/admin/enquiries?status=New" tone="bg-sky-100 text-sky-700" />
        <Stat label="Contacted Leads" value={d.contacted} icon={PhoneCall} to="/admin/enquiries?status=Contacted" tone="bg-indigo-100 text-indigo-700" />
        <Stat label="Quotations Sent" value={d.quoted} icon={Send} to="/admin/enquiries?status=Quotation%20Sent" tone="bg-violet-100 text-violet-700" />
        <Stat label="Converted Leads" value={d.converted} icon={CheckCircle2} to="/admin/enquiries?status=Converted" tone="bg-emerald-100 text-emerald-700" />
        <Stat label="Lost Leads" value={d.lost} icon={XCircle} to="/admin/enquiries?status=Lost" tone="bg-rose-100 text-rose-700" />
        <Stat label={d.overdue ? `Pending Follow-ups · ${d.overdue} overdue` : 'Pending Follow-ups'} value={d.pending.length} icon={AlarmClock} to="/admin/enquiries?followup=pending" tone="bg-amber-100 text-amber-700" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card title="Enquiries by month" className="lg:col-span-2"><BarChart data={d.monthly} /></Card>
        <Card title="Lead conversion status"><Donut data={d.statuses} /></Card>
        <Card title="Enquiries by product category"><HBars data={d.categories} /></Card>
        <Card title="Enquiries by location"><HBars data={d.locations} colour="#a58a5c" /></Card>
        <Card title="Enquiry source"><HBars data={d.sources} colour="#5a4528" /></Card>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card title="Latest enquiries" pad={false} actions={<Link to="/admin/enquiries" className="text-xs font-semibold text-gold hover:text-gold-dark">View all</Link>}>
          {d.recent.length === 0 ? <Empty title="No enquiries yet" hint="New website enquiries will appear here." /> : (
            <ul className="divide-y divide-mist">
              {d.recent.map((e) => (
                <li key={e.id}>
                  <Link to={`/admin/enquiries/${e.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gold-soft/30 sm:px-5">
                    <span className="min-w-0"><span className="block truncate text-sm font-semibold text-bronze">{e.name}</span><span className="block truncate text-xs text-bronze/60">{e.product || e.category} · {e.location}</span></span>
                    <span className="flex shrink-0 flex-col items-end gap-1"><StatusBadge status={e.status} /><span className="text-[11px] text-bronze/50">{fmtDate(e.createdAt)}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Follow-ups due" pad={false} actions={<Link to="/admin/enquiries?followup=pending" className="text-xs font-semibold text-gold hover:text-gold-dark">View all</Link>}>
          {d.due.length === 0 ? <Empty title="Nothing pending" hint="Set follow-up dates on enquiries to see them here." /> : (
            <ul className="divide-y divide-mist">
              {d.due.map((e) => (
                <li key={e.id}>
                  <Link to={`/admin/enquiries/${e.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gold-soft/30 sm:px-5">
                    <span className="min-w-0"><span className="block truncate text-sm font-semibold text-bronze">{e.name}</span><span className="block truncate text-xs text-bronze/60">{e.status} · {staffName(e.assignedTo)}</span></span>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${e.followUp < today ? 'bg-rose-100 text-rose-800' : e.followUp === today ? 'bg-amber-100 text-amber-800' : 'bg-mist/70 text-bronze/70'}`}>{e.followUp < today ? 'Overdue · ' : e.followUp === today ? 'Today · ' : ''}{fmtDate(e.followUp)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}
