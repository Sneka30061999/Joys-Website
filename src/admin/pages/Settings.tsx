import { useState } from 'react'
import { Download, Mail, MessageCircle, RotateCcw, Send, UserCheck } from 'lucide-react'
import { backupJSON, getStoreError, resetEverything, saveSettings, useDB } from '../store'
import { Button, Card, Empty, Field, PageHeader, Pill, Toggle, useConfirm, useToast } from '../ui'
import { fmtDate } from '../lib'
import { EMAIL_RE } from '../../lib/utils'

const ICON = { email: Mail, whatsapp: MessageCircle, customer: UserCheck }

export default function Settings() {
  const db = useDB()
  const s = db.settings
  const toast = useToast()
  const { ask, dialog } = useConfirm()
  const [email, setEmail] = useState(s.notifyEmail)
  const [wa, setWa] = useState(s.whatsappNumber)

  function saveNotify() {
    if (!EMAIL_RE.test(email.trim())) return toast('Enter a valid notification email', 'err')
    if (s.whatsappEnabled && !/^\d{10,15}$/.test(wa.trim())) return toast('WhatsApp number: country code + number, digits only', 'err')
    saveSettings({ notifyEmail: email.trim(), whatsappNumber: wa.trim() })
    toast('Notification settings saved')
  }
  function backup() {
    const url = URL.createObjectURL(new Blob([backupJSON()], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url; a.download = `joys-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <>
      {dialog}
      <PageHeader title="Settings" subtitle="Notifications and data tools." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Enquiry notifications">
          <div className="space-y-4">
            <Field label="Company notification email" hint="Every new enquiry is sent here."><input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <div className="flex items-center justify-between gap-4 rounded-xl bg-cream p-3 text-sm"><span><b className="block">Internal WhatsApp alert</b><span className="text-xs text-bronze/60">Requires an approved WhatsApp Business API provider.</span></span><Toggle checked={s.whatsappEnabled} onChange={(v) => saveSettings({ whatsappEnabled: v })} label="Internal WhatsApp notification" /></div>
            {s.whatsappEnabled && <Field label="WhatsApp number" hint="Country code + number, no + or spaces."><input className="field" inputMode="numeric" value={wa} onChange={(e) => setWa(e.target.value)} /></Field>}
            <div className="flex items-center justify-between gap-4 rounded-xl bg-cream p-3 text-sm"><span><b className="block">Customer confirmation</b><span className="text-xs text-bronze/60">Email a receipt when the customer gave an address.</span></span><Toggle checked={s.customerConfirmation} onChange={(v) => saveSettings({ customerConfirmation: v })} label="Customer confirmation" /></div>
            <Button onClick={saveNotify}>Save notification settings</Button>
            <p className="rounded-xl border border-dashed border-gold/40 bg-gold-soft/30 p-3 text-xs leading-relaxed text-bronze/70">Messages are currently written to the log below instead of being sent, because a static site has no mail server. Connect a backend or an email/WhatsApp service to deliver them for real.</p>
          </div>
        </Card>

        <Card title="Data">
          <div className="space-y-3 text-sm">
            <p className="text-bronze/70">Data is stored in this browser only until a backend is connected. Download a backup regularly.</p>
            <Button variant="outline" className="w-full" onClick={backup}><Download size={16} />Download backup (JSON)</Button>
            <Button variant="ghost" className="w-full !text-rose-700 hover:!bg-rose-50" onClick={() => ask('Reset everything?', 'All enquiries, customers, products, projects, staff accounts and settings in this browser will be erased and reset to a clean install.', () => { resetEverything(); toast('Reset complete') }, 'Reset')}><RotateCcw size={16} />Reset all data</Button>
            {getStoreError() && <p role="alert" className="text-xs text-rose-700">{getStoreError()}</p>}
          </div>
        </Card>
      </div>

      <Card title={`Notification log (${db.outbox.length})`} className="mt-5" pad={false}>
        {db.outbox.length === 0 ? <Empty title="Nothing yet" hint="Submit an enquiry on the website to see notifications appear here." /> : (
          <ul className="divide-y divide-mist">
            {db.outbox.slice(0, 20).map((n) => {
              const I = ICON[n.channel] ?? Send
              return (
                <li key={n.id} className="flex gap-3 px-4 py-3.5 sm:px-5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold-soft text-gold-dark"><I size={15} /></span>
                  <div className="min-w-0 flex-1 text-sm"><p className="flex flex-wrap items-center gap-2 font-semibold">{n.subject}<Pill>{n.channel === 'customer' ? 'to customer' : n.channel}</Pill></p><p className="truncate text-xs text-bronze/60">To {n.to} · {fmtDate(n.at, true)}</p><p className="mt-1 line-clamp-2 whitespace-pre-line text-xs text-bronze/70">{n.body}</p></div>
                </li>
              )
            })}
          </ul>
        )}
      </Card>
    </>
  )
}
