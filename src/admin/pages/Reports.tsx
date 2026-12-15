import { useMemo, useState } from 'react'
import { Download, FileSpreadsheet, Printer } from 'lucide-react'
import { useDB } from '../store'
import { useAuth } from '../auth'
import { BarChart, Button, Card, Empty, HBars, PageHeader } from '../ui'
import { countBy, exportEnquiries, fmtINR, lastMonths, monthKey, monthLabel, monthLongLabel } from '../lib'

export default function Reports() {
  const db = useDB()
  const { can } = useAuth()
  const months = useMemo(() => lastMonths(12), [])
  const [month, setMonth] = useState(months[months.length - 1])
  const staffName = (id: string) => db.staff.find((s) => s.id === id)?.name ?? ''

  const rows = useMemo(() => db.enquiries.filter((e) => monthKey(e.createdAt) === month), [db.enquiries, month])
  const summary = useMemo(() => {
    const n = (s: string) => rows.filter((e) => e.status === s).length
    const converted = n('Converted')
    return {
      total: rows.length, converted, lost: n('Lost'), open: rows.length - converted - n('Lost'),
      rate: rows.length ? Math.round((converted / rows.length) * 100) : 0,
      quoted: rows.filter((e) => e.quotationAmount != null).reduce((s, e) => s + (e.quotationAmount ?? 0), 0),
      won: rows.filter((e) => e.status === 'Converted').reduce((s, e) => s + (e.quotationAmount ?? 0), 0),
    }
  }, [rows])

  const table = useMemo(() => months.map((m) => {
    const list = db.enquiries.filter((e) => monthKey(e.createdAt) === m)
    const conv = list.filter((e) => e.status === 'Converted').length
    return { m, total: list.length, conv, lost: list.filter((e) => e.status === 'Lost').length, rate: list.length ? Math.round((conv / list.length) * 100) : 0, value: list.filter((e) => e.status === 'Converted').reduce((s, e) => s + (e.quotationAmount ?? 0), 0) }
  }), [months, db.enquiries])

  return (
    <>
      <PageHeader title="Reports" subtitle="Monthly enquiry performance." actions={<>
        <select aria-label="Month" className="field !min-h-11 !w-auto !py-2.5 !text-sm" value={month} onChange={(e) => setMonth(e.target.value)}>{[...months].reverse().map((m) => <option key={m} value={m}>{monthLongLabel(m)}</option>)}</select>
        {can('enquiries.export') && <>
          <Button variant="outline" disabled={!rows.length} onClick={() => exportEnquiries(rows, staffName, 'csv', `enquiries-${month}`)}><Download size={16} />CSV</Button>
          <Button variant="outline" disabled={!rows.length} onClick={() => exportEnquiries(rows, staffName, 'xls', `enquiries-${month}`)}><FileSpreadsheet size={16} />Excel</Button></>}
        <Button variant="outline" onClick={() => window.print()}><Printer size={16} />Print</Button>
      </>} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {([['Enquiries', summary.total], ['Converted', summary.converted], ['Lost', summary.lost], ['Still open', summary.open], ['Conversion rate', `${summary.rate}%`], ['Converted value', fmtINR(summary.won)]] as const).map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-mist bg-white p-4 shadow-sm"><p className="font-display text-3xl font-bold leading-none text-gold-dark">{v}</p><p className="mt-1.5 text-xs font-medium text-bronze/65">{l} · {monthLabel(month)}</p></div>
        ))}
      </div>
      {summary.quoted > 0 && <p className="mt-2 text-xs text-bronze/55">Total quoted this month: {fmtINR(summary.quoted)}</p>}

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card title="Enquiries – last 12 months" className="lg:col-span-3"><BarChart data={table.map((t) => ({ label: monthLabel(t.m), value: t.total }))} /></Card>
        <Card title={`By category · ${monthLabel(month)}`}><HBars data={countBy(rows, (e) => e.category)} /></Card>
        <Card title={`By location · ${monthLabel(month)}`}><HBars data={countBy(rows, (e) => e.location)} colour="#a58a5c" /></Card>
        <Card title={`By source · ${monthLabel(month)}`}><HBars data={countBy(rows, (e) => e.source)} colour="#5a4528" /></Card>
      </div>

      <Card title="Month-by-month" className="mt-5" pad={false}>
        {db.enquiries.length === 0 ? <Empty title="No data yet" /> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="border-b border-mist bg-cream/70 text-[11px] uppercase tracking-wider text-gold-dark"><tr><th className="px-4 py-3">Month</th><th className="px-3 py-3 text-right">Enquiries</th><th className="px-3 py-3 text-right">Converted</th><th className="px-3 py-3 text-right">Lost</th><th className="px-3 py-3 text-right">Conv. rate</th><th className="px-4 py-3 text-right">Converted value</th></tr></thead>
              <tbody className="divide-y divide-mist">
                {[...table].reverse().map((t) => (
                  <tr key={t.m} className={t.m === month ? 'bg-gold-soft/30' : ''}><td className="px-4 py-2.5 font-medium">{monthLongLabel(t.m)}</td><td className="px-3 py-2.5 text-right">{t.total}</td><td className="px-3 py-2.5 text-right">{t.conv}</td><td className="px-3 py-2.5 text-right">{t.lost}</td><td className="px-3 py-2.5 text-right">{t.rate}%</td><td className="px-4 py-2.5 text-right">{fmtINR(t.value)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  )
}
