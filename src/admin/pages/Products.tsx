import { useMemo, useState } from 'react'
import { Archive, ArchiveRestore, Eye, EyeOff, Pencil, Search, Star, Trash2 } from 'lucide-react'
import { CATEGORIES, PALETTE, categoryById, slugify, type CategoryId } from '../../data/products'
import StoneSwatch from '../../components/StoneSwatch'
import { removeProduct, saveProduct, uid, useDB } from '../store'
import { useAuth } from '../auth'
import { AddButton, Button, Card, Empty, Field, ImagePicker, Modal, PageHeader, Pagination, Pill, TagInput, Toggle, useConfirm, useToast } from '../ui'
import type { AdminProduct } from '../types'

const PAGE = 24
const blank = (): AdminProduct => ({
  id: uid('pr'), slug: '', name: '', category: 'marbles', description: '', colours: [], finishes: [], dimensions: [], thickness: [], applications: [], images: [],
  visible: true, archived: false, featured: false, createdAt: new Date().toISOString(),
})

function ProductForm({ initial, onClose }: { initial: AdminProduct; onClose: () => void }) {
  const db = useDB()
  const toast = useToast()
  const isNew = !db.products.some((p) => p.id === initial.id)
  const [p, setP] = useState(initial)
  const [err, setErr] = useState<Record<string, string>>({})
  const cat = categoryById(p.category)
  const patch = (x: Partial<AdminProduct>) => setP((cur) => ({ ...cur, ...x }))

  function submit() {
    const x: Record<string, string> = {}
    if (!p.name.trim()) x.name = 'Product name is required.'
    const slug = isNew || !p.slug ? slugify(p.name) : p.slug
    if (!slug) x.name = 'Use letters or numbers in the name.'
    if (db.products.some((o) => o.id !== p.id && o.slug === slug)) x.name = 'A product with this name already exists.'
    if (!p.description.trim()) x.description = 'Add a short description.'
    setErr(x)
    if (Object.keys(x).length) return toast('Please fix the highlighted fields', 'err')
    const e = saveProduct({ ...p, slug, name: p.name.trim(), description: p.description.trim() })
    if (e) return toast(e, 'err')
    toast(isNew ? 'Product added' : 'Product updated')
    onClose()
  }

  return (
    <Modal
      open
      wide
      onClose={onClose}
      title={isNew ? 'Add product' : 'Edit product'}
      footer={<><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={submit}>{isNew ? 'Add product' : 'Save changes'}</Button></>}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Product name" error={err.name} className="sm:col-span-2"><input className="field" value={p.name} onChange={(e) => patch({ name: e.target.value })} placeholder="e.g. Makrana White Marble" /></Field>
        <Field label="Category">
          <select className="field" value={p.category} onChange={(e) => patch({ category: e.target.value as CategoryId })}>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </Field>
        <Field label="Visibility">
          <div className="flex h-12 items-center gap-6 text-sm">
            <label className="flex items-center gap-2"><Toggle checked={p.visible} onChange={(v) => patch({ visible: v })} label="Visible on website" />Visible</label>
            <label className="flex items-center gap-2"><Toggle checked={p.featured} onChange={(v) => patch({ featured: v })} label="Feature on homepage" />Homepage</label>
          </div>
        </Field>
        <Field label="Description" error={err.description} className="sm:col-span-2"><textarea className="field resize-y" rows={4} value={p.description} onChange={(e) => patch({ description: e.target.value })} /></Field>
        <Field label="Colours" hint="Press Enter or comma after each." className="sm:col-span-2"><TagInput value={p.colours} onChange={(colours) => patch({ colours })} suggestions={Object.keys(PALETTE)} placeholder="White, Beige…" /></Field>
        <Field label="Finishes"><TagInput value={p.finishes} onChange={(finishes) => patch({ finishes })} suggestions={['Polished', 'Honed', 'Textured', 'Lapatra', 'Natural', 'Leathered', 'Flamed']} placeholder="Polished…" /></Field>
        <Field label="Applications"><TagInput value={p.applications} onChange={(applications) => patch({ applications })} suggestions={cat.applications} placeholder="Flooring…" /></Field>
        <Field label="Dimensions"><TagInput value={p.dimensions} onChange={(dimensions) => patch({ dimensions })} suggestions={['600 × 600 mm', '600 × 1200 mm', '800 × 800 mm', 'Slabs 2400 × 1200 mm']} placeholder="600 × 600 mm…" /></Field>
        <Field label="Thickness"><TagInput value={p.thickness} onChange={(thickness) => patch({ thickness })} suggestions={['12 mm', '15 mm', '18 mm', '20 mm', '30 mm']} placeholder="18 mm…" /></Field>
        <div className="sm:col-span-2"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-dark">Product images</span><ImagePicker value={p.images} onChange={(images) => patch({ images })} /></div>
      </div>
    </Modal>
  )
}

export default function Products() {
  const db = useDB()
  const { can } = useAuth()
  const toast = useToast()
  const { ask, dialog } = useConfirm()
  const editable = can('products.edit')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [view, setView] = useState<'active' | 'hidden' | 'featured' | 'archived' | 'all'>('active')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<AdminProduct | null>(null)

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    return db.products.filter((p) => {
      if (cat && p.category !== cat) return false
      if (view === 'active' && (p.archived)) return false
      if (view === 'hidden' && (p.visible || p.archived)) return false
      if (view === 'featured' && !p.featured) return false
      if (view === 'archived' && !p.archived) return false
      return !s || [p.name, p.colours.join(' '), p.finishes.join(' ')].join(' ').toLowerCase().includes(s)
    })
  }, [db.products, q, cat, view])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const pg = Math.min(page, pages)
  const shown = rows.slice((pg - 1) * PAGE, pg * PAGE)
  const toggle = (p: AdminProduct, x: Partial<AdminProduct>, msg: string) => { const e = saveProduct({ ...p, ...x }); toast(e || msg, e ? 'err' : 'ok') }

  return (
    <>
      {dialog}
      {editing && <ProductForm initial={editing} onClose={() => setEditing(null)} />}
      <PageHeader title="Products" subtitle={`${db.products.filter((p) => !p.archived).length} products · ${db.products.filter((p) => p.featured).length} featured on the homepage`} actions={editable && <AddButton onClick={() => setEditing(blank())}>Add product</AddButton>} />

      <Card className="mb-4" pad={false}>
        <div className="grid gap-3 p-4 sm:grid-cols-[1fr_12rem_12rem]">
          <label className="relative"><span className="sr-only">Search products</span><Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" /><input className="field !pl-10" placeholder="Search products…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} /></label>
          <select aria-label="Category" className="field" value={cat} onChange={(e) => { setCat(e.target.value); setPage(1) }}><option value="">All categories</option>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <select aria-label="Show" className="field" value={view} onChange={(e) => { setView(e.target.value as typeof view); setPage(1) }}><option value="active">Active</option><option value="hidden">Hidden</option><option value="featured">Featured</option><option value="archived">Archived</option><option value="all">All</option></select>
        </div>
      </Card>

      <Card pad={false}>
        {shown.length === 0 ? <Empty title="No products found" /> : (
          <ul className="grid grid-cols-1 gap-4 p-4 min-[520px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {shown.map((p) => (
              <li key={p.id} className={`flex flex-col overflow-hidden rounded-2xl border border-mist bg-white ${p.archived ? 'opacity-60' : ''}`}>
                <div className="relative aspect-[16/10] bg-mist/40">
                  {p.images[0] ? <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" /> : <StoneSwatch colour={p.colours[0] ?? 'Beige'} pattern={categoryById(p.category).pattern} seed={p.slug.length * 7} />}
                  <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                    {p.featured && <Pill tone="gold"><Star size={10} />Featured</Pill>}
                    {p.archived ? <Pill tone="red">Archived</Pill> : !p.visible && <Pill>Hidden</Pill>}
                  </div>
                  {p.images.length > 1 && <span className="absolute bottom-2 right-2 rounded-full bg-bronze/70 px-2 py-0.5 text-[10px] font-semibold text-cream">{p.images.length} photos</span>}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">{categoryById(p.category).name}</p>
                  <h3 className="mt-0.5 text-xl leading-tight">{p.name}</h3>
                  <p className="mt-1 truncate text-xs text-bronze/60">{[p.colours.join(', '), p.finishes.join(', ')].filter(Boolean).join(' · ') || '—'}</p>
                  {editable ? (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      <Button size="sm" variant="outline" onClick={() => setEditing(p)}><Pencil size={13} />Edit</Button>
                      <Button size="sm" variant="ghost" aria-label={p.visible ? 'Hide from website' : 'Show on website'} title={p.visible ? 'Hide from website' : 'Show on website'} onClick={() => toggle(p, { visible: !p.visible }, p.visible ? 'Hidden from website' : 'Now visible')}>{p.visible ? <Eye size={15} /> : <EyeOff size={15} />}</Button>
                      <Button size="sm" variant="ghost" aria-label={p.featured ? 'Remove from homepage' : 'Feature on homepage'} title={p.featured ? 'Remove from homepage' : 'Feature on homepage'} onClick={() => toggle(p, { featured: !p.featured }, p.featured ? 'Removed from homepage' : 'Featured on homepage')}><Star size={15} className={p.featured ? 'fill-gold text-gold' : ''} /></Button>
                      <Button size="sm" variant="ghost" aria-label={p.archived ? 'Restore' : 'Archive'} title={p.archived ? 'Restore' : 'Archive'} onClick={() => toggle(p, { archived: !p.archived, ...(p.archived ? {} : { featured: false }) }, p.archived ? 'Restored' : 'Archived')}>{p.archived ? <ArchiveRestore size={15} /> : <Archive size={15} />}</Button>
                      <Button size="sm" variant="ghost" className="!text-rose-700 hover:!bg-rose-50" aria-label="Delete" title="Delete" onClick={() => ask('Delete product?', `“${p.name}” will be removed permanently. Consider archiving instead to keep it for later.`, () => { removeProduct(p.id); toast('Product deleted') })}><Trash2 size={15} /></Button>
                    </div>
                  ) : <p className="mt-auto pt-4 text-xs text-bronze/45">View only</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={pg} pages={pages} total={rows.length} onPage={setPage} />
      </Card>
    </>
  )
}
