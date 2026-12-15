import { useState } from 'react'
import { Building2, Eye, EyeOff, MapPin, Pencil, ShieldCheck, Trash2 } from 'lucide-react'
import { PALETTE } from '../../data/products'
import StoneSwatch from '../../components/StoneSwatch'
import { removeProject, saveProject, uid, useDB } from '../store'
import { useAuth } from '../auth'
import { AddButton, Button, Card, Empty, Field, ImagePicker, Modal, PageHeader, Pill, TagInput, Toggle, useConfirm, useToast } from '../ui'
import type { AdminProject } from '../types'

const CATS = ['Residential · Real Estate', 'Commercial · Retail', 'Educational Institution', 'Airport', 'Hospitality', 'Infrastructure', 'Institutional']
const blank = (): AdminProject => ({ id: uid('pj'), name: '', location: '', category: '', client: '', clientApproved: false, materials: [], description: '', photos: [], pattern: 'veined', colour: 'Beige', published: false, createdAt: new Date().toISOString() })

function ProjectForm({ initial, onClose }: { initial: AdminProject; onClose: () => void }) {
  const db = useDB()
  const toast = useToast()
  const isNew = !db.projects.some((p) => p.id === initial.id)
  const [p, setP] = useState(initial)
  const [err, setErr] = useState<Record<string, string>>({})
  const patch = (x: Partial<AdminProject>) => setP((c) => ({ ...c, ...x }))
  const cats = [...new Set([...CATS, ...db.projects.map((x) => x.category).filter(Boolean)])]

  function submit() {
    const x: Record<string, string> = {}
    if (!p.name.trim()) x.name = 'Project name is required.'
    if (!p.location.trim()) x.location = 'Location is required.'
    if (!p.category.trim()) x.category = 'Choose or type a category.'
    setErr(x)
    if (Object.keys(x).length) return toast('Please fix the highlighted fields', 'err')
    const e = saveProject({ ...p, name: p.name.trim(), location: p.location.trim(), category: p.category.trim(), client: p.client.trim(), description: p.description.trim() })
    if (e) return toast(e, 'err')
    toast(isNew ? 'Project added' : 'Project updated')
    onClose()
  }

  return (
    <Modal open wide onClose={onClose} title={isNew ? 'Add project' : 'Edit project'} footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={submit}>{isNew ? 'Add project' : 'Save changes'}</Button></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Project name" error={err.name} className="sm:col-span-2"><input className="field" value={p.name} onChange={(e) => patch({ name: e.target.value })} /></Field>
        <Field label="Location" error={err.location}><input className="field" value={p.location} onChange={(e) => patch({ location: e.target.value })} placeholder="City, State" /></Field>
        <Field label="Project category" error={err.category}><input className="field" list="proj-cats" value={p.category} onChange={(e) => patch({ category: e.target.value })} /><datalist id="proj-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist></Field>
        <Field label="Client / organisation"><input className="field" value={p.client} onChange={(e) => patch({ client: e.target.value })} /></Field>
        <Field label="Client approval"><label className="flex h-12 items-center gap-3 text-sm"><Toggle checked={p.clientApproved} onChange={(v) => patch({ clientApproved: v })} label="Client approved public display" />Approved to display name publicly</label></Field>
        <Field label="Materials supplied" className="sm:col-span-2"><TagInput value={p.materials} onChange={(materials) => patch({ materials })} placeholder="Makrana White Marble, Black Granite…" /></Field>
        <Field label="Description" className="sm:col-span-2"><textarea className="field resize-y" rows={3} value={p.description} onChange={(e) => patch({ description: e.target.value })} /></Field>
        <Field label="Placeholder tone" hint="Used on the website until photographs are uploaded."><select className="field" value={p.colour} onChange={(e) => patch({ colour: e.target.value })}>{Object.keys(PALETTE).map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Status"><label className="flex h-12 items-center gap-3 text-sm"><Toggle checked={p.published} onChange={(v) => patch({ published: v })} label="Published" />{p.published ? 'Published on website' : 'Unpublished (draft)'}</label></Field>
        <div className="sm:col-span-2"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-dark">Project photographs</span><ImagePicker value={p.photos} onChange={(photos) => patch({ photos })} /></div>
      </div>
    </Modal>
  )
}

export default function Projects() {
  const db = useDB()
  const { can } = useAuth()
  const toast = useToast()
  const { ask, dialog } = useConfirm()
  const editable = can('projects.edit')
  const [editing, setEditing] = useState<AdminProject | null>(null)
  const [show, setShow] = useState<'all' | 'published' | 'draft'>('all')
  const list = db.projects.filter((p) => show === 'all' || (show === 'published' ? p.published : !p.published))

  return (
    <>
      {dialog}
      {editing && <ProjectForm initial={editing} onClose={() => setEditing(null)} />}
      <PageHeader title="Projects" subtitle={`${db.projects.filter((p) => p.published).length} published · ${db.projects.filter((p) => !p.published).length} drafts`} actions={<>
        <select aria-label="Show" className="field !min-h-11 !w-auto !py-2.5 !text-sm" value={show} onChange={(e) => setShow(e.target.value as typeof show)}><option value="all">All projects</option><option value="published">Published</option><option value="draft">Unpublished</option></select>
        {editable && <AddButton onClick={() => setEditing(blank())}>Add project</AddButton>}</>} />
      <Card pad={false}>
        {list.length === 0 ? <Empty title="No projects" hint="Add your first project to showcase it on the website." /> : (
          <ul className="grid grid-cols-1 gap-4 p-4 min-[520px]:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-mist bg-white">
                <div className="relative aspect-[16/9] bg-mist/40">
                  {p.photos[0] ? <img src={p.photos[0]} alt={p.name} className="h-full w-full object-cover" /> : <StoneSwatch colour={p.colour} pattern={p.pattern} seed={p.name.length * 5} />}
                  <div className="absolute left-2 top-2"><Pill tone={p.published ? 'green' : 'gray'}>{p.published ? 'Published' : 'Draft'}</Pill></div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">{p.category}</p>
                  <h3 className="mt-0.5 text-xl leading-tight">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-bronze/65"><MapPin size={12} className="text-gold" />{p.location}</p>
                  {p.client && <p className="mt-1 flex items-center gap-1 text-xs text-bronze/65"><Building2 size={12} className="text-gold" />{p.client}{p.clientApproved ? <span className="inline-flex items-center gap-0.5 text-emerald-700"><ShieldCheck size={12} />approved</span> : <span className="text-amber-700">· awaiting approval (hidden)</span>}</p>}
                  {p.materials.length > 0 && <p className="mt-2 line-clamp-2 text-xs text-bronze/60">Materials: {p.materials.join(', ')}</p>}
                  {editable && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      <Button size="sm" variant="outline" onClick={() => setEditing(p)}><Pencil size={13} />Edit</Button>
                      <Button size="sm" variant="ghost" onClick={() => { saveProject({ ...p, published: !p.published }); toast(p.published ? 'Unpublished' : 'Published') }}>{p.published ? <EyeOff size={15} /> : <Eye size={15} />}{p.published ? 'Unpublish' : 'Publish'}</Button>
                      <Button size="sm" variant="ghost" className="!text-rose-700 hover:!bg-rose-50" aria-label="Delete project" onClick={() => ask('Delete project?', `“${p.name}” will be removed permanently.`, () => { removeProject(p.id); toast('Project deleted') })}><Trash2 size={15} /></Button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
