'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ChevronLeft, ChevronRight, Save, Upload, X, ImageIcon, Headphones } from 'lucide-react'
import { compressImage } from '@/lib/compressImage'
import { parseYouTubeList } from '@/lib/youtube'

import { categories, categoryName } from '@/lib/products'
import { brandLabel } from '@/lib/brands'

// Categorias vêm da mesma lista dos menus da loja: o que o Daniel escolhe aqui aparece no site.
// Mallets e vassourinhas são baquetas; Wincent e Dynabeat são marcas.

// Marcas que a loja vende primeiro; as outras ficam num grupo à parte para um produto novo
const SHOP_BRANDS = ['istanbul', 'wincent', 'dynabeat', 'pinguim', 'pearl', 'hardbeat', 'dw', 'torelli', 'tunebot', 'rockkey', 'outro']
const OTHER_BRANDS = ['evans', 'remo', 'tama', 'mapex', 'yamaha', 'sonor', 'gretsch', 'ludwig', 'zildjian', 'sabian', 'meinl']

/** Aceita "1.299,90", "1299,9", "1299.90" ou "R$ 1.299": devolve número ou NaN */
export function parsePrice(raw: string): number {
  const t = raw.replace(/[^\d.,]/g, '')
  if (!t) return NaN
  if (t.includes(',')) return Number(t.replace(/\./g, '').replace(',', '.'))
  // Sem vírgula: pontos em grupos de 3 são milhar ("1.299"); senão é decimal ("1299.9")
  return /^\d{1,3}(\.\d{3})+$/.test(t) ? Number(t.replace(/\./g, '')) : Number(t)
}

const formatBRL = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// 'Custom': feito sob encomenda; o site mostra preço sob consulta e leva ao WhatsApp
const BADGES = ['Novo', 'Premium', 'Signature', 'Effect', 'Oferta', 'Destaque', 'Custom', '']

interface FormData {
  name: string
  category: string
  brand: string
  price: string
  oldPrice: string
  image: string
  /** Fotos extras, depois da principal */
  images: string[]
  badge: string
  description: string
  featured: boolean
  active: boolean
  soldOut: boolean
  audio: string
  /** Links do YouTube, um por linha */
  videos: string
}

interface ProductFormProps {
  initialData?: Partial<FormData> & { id?: number }
  mode: 'create' | 'edit'
}

const emptyForm: FormData = {
  name: '', category: 'pratos', brand: 'istanbul',
  price: '', oldPrice: '', image: '', images: [], badge: '',
  description: '', featured: false, active: true, soldOut: false, audio: '', videos: '',
}

function AudioUploader({
  value,
  category,
  onChange,
}: {
  value: string
  category: string
  onChange: (url: string) => void
}) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  async function uploadFile(file: File) {
    setUploading(true)
    setUploadError('')
    const fd = new FormData()
    fd.append('file', file)
    fd.append('category', category)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) setUploadError(data.error ?? `Erro ao enviar áudio (HTTP ${res.status}).`)
      else onChange(data.url)
    } catch {
      setUploadError('Falha de conexão ao enviar áudio.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-3">
      <label className="label">
        Áudio do produto <span className="text-gray-400 font-normal">opcional · MP3 ou M4A até 4MB, de 5 a 15 segundos</span>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
          <Upload size={16} /> {uploading ? 'Enviando...' : 'Enviar áudio'}
          <input
            type="file"
            accept="audio/*"
            className="sr-only"
            disabled={uploading}
            onChange={e => e.target.files?.[0] && uploadFile(e.target.files[0])}
          />
        </label>
        {value && (
          <button type="button" onClick={() => onChange('')} className="text-sm text-red-600 hover:underline">
            Remover áudio
          </button>
        )}
      </div>
      <input
        type="url"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="ou cole o link do áudio"
        className="input"
      />
      {value && <audio controls src={value} className="w-full" preload="none" />}
      {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
    </div>
  )
}

const MAX_PHOTOS = 12

function ImageGallery({
  value,
  category,
  onChange,
}: {
  value: string[]
  category: string
  /** Recebe uma função de atualização: uploads terminam fora de ordem e não podem se sobrescrever */
  onChange: (update: (urls: string[]) => string[]) => void
}) {
  const [uploading, setUploading] = useState(0)
  const [uploadError, setUploadError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [manualUrl, setManualUrl] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  async function uploadFile(file: File): Promise<string | null> {
    const fd = new FormData()
    fd.append('file', await compressImage(file))
    fd.append('category', category)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      // Respostas de erro da plataforma (ex.: 413) podem não ser JSON
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setUploadError(
          res.status === 413
            ? `"${file.name}" é grande demais mesmo depois de reduzida. Tente outra foto.`
            : data.error ?? `Erro ao enviar "${file.name}" (HTTP ${res.status}).`
        )
        return null
      }
      return data.url as string
    } catch {
      setUploadError(`Falha de conexão ao enviar "${file.name}".`)
      return null
    }
  }

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return
    setUploadError('')
    const room = MAX_PHOTOS - value.length
    const list = Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, Math.max(room, 0))
    if (files.length > list.length) {
      setUploadError(`Máximo de ${MAX_PHOTOS} fotos por produto (só imagens).`)
    }
    if (!list.length) return
    setUploading(n => n + list.length)
    // Uma por vez, na ordem escolhida
    for (const file of list) {
      const url = await uploadFile(file)
      if (url) onChange(urls => [...urls, url].slice(0, MAX_PHOTOS))
      setUploading(n => n - 1)
    }
    if (inputRef.current) inputRef.current.value = ''
  }

  function move(index: number, to: number) {
    if (to < 0 || to >= value.length) return
    onChange(urls => {
      const next = [...urls]
      const [item] = next.splice(index, 1)
      next.splice(to, 0, item)
      return next
    })
  }

  function addManual() {
    const url = manualUrl.trim()
    if (!url || value.length >= MAX_PHOTOS) return
    onChange(urls => [...urls, url].slice(0, MAX_PHOTOS))
    setManualUrl('')
  }

  return (
    <div className="space-y-3">
      <label className="label">
        Fotos do produto * <span className="text-gray-400 font-normal">a primeira é a foto principal</span>
      </label>

      {value.length > 0 && (
        <ul className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {value.map((url, i) => (
            <li key={`${url}-${i}`} className={`relative rounded-xl border bg-white p-1.5 ${i === 0 ? 'border-orange-400 ring-2 ring-orange-100' : 'border-gray-200'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- prévia de URL qualquer no admin */}
              <img
                src={url}
                alt={`Foto ${i + 1}`}
                className="aspect-square w-full rounded-lg object-contain bg-gray-50"
                onError={e => { (e.target as HTMLImageElement).src = '/placeholder-produto.jpg' }}
              />
              {i === 0 && (
                <span className="absolute left-2 top-2 rounded bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Principal</span>
              )}
              <button
                type="button"
                onClick={() => onChange(urls => urls.filter((_, j) => j !== i))}
                className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow hover:text-red-600"
                title="Remover foto"
                aria-label={`Remover foto ${i + 1}`}
              >
                <X size={16} />
              </button>
              <div className="mt-1.5 flex items-center justify-between gap-1 text-[11px]">
                <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className="flex h-9 w-9 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-30" aria-label={`Mover foto ${i + 1} para a esquerda`}><ChevronLeft size={18} aria-hidden /></button>
                {i !== 0 ? (
                  <button type="button" onClick={() => move(i, 0)} className="min-h-9 px-1 text-xs font-semibold text-orange-700 hover:underline">Tornar principal</button>
                ) : <span />}
                <button type="button" onClick={() => move(i, i + 1)} disabled={i === value.length - 1} className="flex h-9 w-9 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-30" aria-label={`Mover foto ${i + 1} para a direita`}><ChevronRight size={18} aria-hidden /></button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {value.length < MAX_PHOTOS && (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files) }}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          className={`relative flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-6 cursor-pointer transition ${
            dragging
              ? 'border-orange-400 bg-orange-50'
              : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/50'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={e => handleFiles(e.target.files)}
          />
          {uploading > 0 ? (
            <>
              <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-gray-500">Enviando {uploading} foto{uploading > 1 ? 's' : ''}...</p>
            </>
          ) : (
            <>
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Upload size={18} className="text-orange-500" />
              </div>
              <p className="text-sm font-semibold text-gray-700">
                {value.length ? 'Adicionar mais fotos' : 'Clique ou arraste as fotos aqui'}
              </p>
              <p className="text-xs text-gray-400">
                Várias de uma vez · até {MAX_PHOTOS} fotos · fotos grandes são reduzidas automaticamente
              </p>
            </>
          )}
        </div>
      )}

      {uploadError && (
        <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {uploadError}
        </p>
      )}

      {/* Fallback: URL manual */}
      <details className="group">
        <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-600 transition select-none">
          Ou adicione uma foto pela URL
        </summary>
        <div className="mt-2 flex gap-2">
          <input
            value={manualUrl}
            onChange={e => setManualUrl(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addManual() } }}
            placeholder="https://... ou /produtos/categoria/imagem.jpg"
            className="input font-mono text-xs"
          />
          <button type="button" onClick={addManual} className="shrink-0 rounded-lg border border-gray-200 px-3 text-xs font-semibold text-gray-700 hover:bg-gray-50">
            Adicionar
          </button>
        </div>
      </details>
    </div>
  )
}

export default function ProductForm({ initialData, mode }: ProductFormProps) {
  const [initial] = useState<FormData>(() => {
    const base = { ...emptyForm, ...initialData }
    // Preços chegam como número em texto ("1299.9"): mostrados no formato brasileiro
    const fmt = (v: string) => { const n = parsePrice(v); return v && Number.isFinite(n) ? formatBRL(n) : v }
    return { ...base, price: fmt(base.price), oldPrice: fmt(base.oldPrice) }
  })
  const [form, setForm] = useState<FormData>(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  function set(field: keyof FormData, value: string | boolean | string[]) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const price = parsePrice(form.price)
  const oldPrice = parsePrice(form.oldPrice)
  const custom = form.badge === 'Custom'
  // Custom pode ficar sem preço (o site mostra "preço sob consulta")
  const priceError = form.price && !(price > 0) && !(custom && price === 0) ? 'Preço inválido. Exemplo: 1.299,90' : ''
  const oldPriceError = form.oldPrice
    ? !(oldPrice > 0) ? 'Preço inválido. Exemplo: 1.499,90'
      : price > 0 && oldPrice <= price ? 'O preço antigo precisa ser maior que o atual para mostrar desconto.' : ''
    : ''

  // Alterações não salvas: avisa antes de sair (botão voltar, Cancelar ou fechar a aba)
  const dirty = !saving && JSON.stringify(form) !== JSON.stringify(initial)
  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])
  const confirmLeave = (e: React.MouseEvent) => {
    if (dirty && !window.confirm('Sair sem salvar? As alterações deste produto serão perdidas.')) e.preventDefault()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.image.trim()) {
      setError('Adicione pelo menos uma foto ao produto.')
      return
    }
    if (priceError || oldPriceError || (!(price > 0) && !custom)) {
      setError(priceError || oldPriceError || 'Informe o preço do produto. Para bateria sob encomenda, escolha o selo "Custom" e deixe sem preço.')
      document.getElementById(oldPriceError && !priceError ? 'oldPrice' : 'price')?.focus()
      return
    }
    setSaving(true)
    setError('')

    const payload = {
      name: form.name.trim(),
      category: form.category,
      brand: form.brand,
      price: price > 0 ? price : 0,
      // null (e não undefined) para que a edição consiga limpar esses campos
      oldPrice: form.oldPrice ? oldPrice : null,
      image: form.image.trim(),
      images: form.images.length ? form.images : null,
      badge: form.badge || null,
      description: form.description.trim(),
      featured: form.featured,
      active: form.active,
      soldOut: form.soldOut,
      audio: form.audio.trim() || null,
      videos: form.videos.split(/\s+/).map(v => v.trim()).filter(Boolean),
    }

    const url = mode === 'edit' && initialData?.id
      ? `/api/admin/products/${initialData.id}`
      : '/api/admin/products'

    try {
      const res = await fetch(url, {
        method: mode === 'edit' ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        router.push('/admin/dashboard')
        router.refresh()
        return
      }
      const data = await res.json().catch(() => ({}))
      setError(data.error ?? 'Erro ao salvar produto.')
    } catch {
      setError('Falha de conexão ao salvar produto.')
    }
    setSaving(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center gap-4 shadow-lg">
        <Link href="/admin/dashboard" onClick={confirmLeave} aria-label="Voltar para a lista" className="flex h-11 w-11 items-center justify-center rounded-md text-gray-400 hover:text-white transition">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="font-bold text-lg leading-none">
            {mode === 'edit' ? 'Editar Produto' : 'Novo Produto'}
          </h1>
          <p className="text-gray-400 text-xs">Vintage Drum Shop — Admin</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic info */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Informações Básicas</h2>

            <div>
              <label htmlFor="name" className="label">Nome do produto *</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder='Ex: Prato Istanbul Agop Xist Crash 18"'
                className="input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="category" className="label">Categoria *</label>
                <select id="category" required value={form.category} onChange={e => set('category', e.target.value)} className="input">
                  {[...new Set([...categories.map(c => c.id), form.category])].map(c => (
                    <option key={c} value={c}>{categoryName(c)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="brand" className="label">Marca *</label>
                <select id="brand" required value={form.brand} onChange={e => set('brand', e.target.value)} className="input">
                  <optgroup label="Marcas da loja">
                    {SHOP_BRANDS.map(b => (
                      <option key={b} value={b}>{b === 'outro' ? 'Outra / sem marca' : brandLabel(b)}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Outras marcas">
                    {[...new Set([...OTHER_BRANDS, form.brand])].filter(b => !SHOP_BRANDS.includes(b)).map(b => (
                      <option key={b} value={b}>{brandLabel(b)}</option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="description" className="label">Descrição *</label>
              <textarea
                id="description"
                required
                rows={5}
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Descreva o produto, suas características e diferenciais..."
                className="input resize-none"
              />
            </div>
          </section>

          {/* Pricing */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Preços</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="price" className="label">Preço atual (R$) *</label>
                <input
                  id="price"
                  required={!custom}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={form.price}
                  onChange={e => set('price', e.target.value)}
                  onBlur={() => { const n = parsePrice(form.price); if (Number.isFinite(n)) set('price', formatBRL(n)) }}
                  placeholder="1.299,90"
                  aria-invalid={priceError ? true : undefined}
                  aria-describedby="price-hint"
                  className="input tabular-nums"
                />
                <p id="price-hint" className={`text-xs mt-1 ${priceError ? 'text-red-600' : 'text-gray-400'}`}>
                  {priceError || (custom ? 'Custom: pode deixar em branco para "preço sob consulta"' : 'Pode digitar com vírgula: 1.299,90')}
                </p>
              </div>
              <div>
                <label htmlFor="oldPrice" className="label">Preço antigo (R$) <span className="text-gray-400 font-normal">opcional</span></label>
                <input
                  id="oldPrice"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={form.oldPrice}
                  onChange={e => set('oldPrice', e.target.value)}
                  onBlur={() => { const n = parsePrice(form.oldPrice); if (Number.isFinite(n)) set('oldPrice', formatBRL(n)) }}
                  placeholder="1.499,90"
                  aria-invalid={oldPriceError ? true : undefined}
                  aria-describedby="oldPrice-hint"
                  className="input tabular-nums"
                />
                <p id="oldPrice-hint" className={`text-xs mt-1 ${oldPriceError ? 'text-red-600' : 'text-gray-400'}`}>
                  {oldPriceError || 'Aparece riscado para indicar desconto'}
                </p>
              </div>
            </div>
          </section>

          {/* Som: o que mais vende um prato. Vem logo depois do básico */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
            <div>
              <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide flex items-center gap-2">
                <Headphones size={16} />
                Som
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                O cliente escolhe o prato pelo som. Um áudio ou vídeo aparece perto do preço, na página do produto.
              </p>
            </div>

            <AudioUploader
              value={form.audio}
              category={form.category}
              onChange={url => set('audio', url)}
            />

            <div>
              <label htmlFor="videos" className="label">
                Vídeos do YouTube <span className="text-gray-400 font-normal">opcional · um link por linha</span>
              </label>
              <textarea
                id="videos"
                rows={3}
                value={form.videos}
                onChange={e => set('videos', e.target.value)}
                placeholder={'https://www.youtube.com/shorts/...\nhttps://www.youtube.com/watch?v=...'}
                className="input font-mono text-xs resize-y"
              />
              {(() => {
                const lines = form.videos.split(/\s+/).filter(Boolean)
                const valid = parseYouTubeList(lines)
                const invalid = lines.length - valid.length
                return lines.length > 0 ? (
                  <p className={`mt-1 text-xs ${invalid ? 'text-red-600' : 'text-gray-500'}`}>
                    {valid.length} vídeo{valid.length !== 1 ? 's' : ''} reconhecido{valid.length !== 1 ? 's' : ''}
                    {invalid > 0 && ` · ${invalid} link${invalid > 1 ? 's' : ''} que não parece${invalid > 1 ? 'm' : ''} do YouTube`}
                    {' · '}Aparecem na página do produto, em &quot;Ouça o som&quot;, na ordem acima.
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-gray-500">Links do YouTube (vídeos ou Shorts). Aparecem na página do produto, em &quot;Ouça o som&quot;.</p>
                )
              })()}
            </div>

          </section>

          {/* Image & badge */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide flex items-center gap-2">
              <ImageIcon size={16} />
              Fotos e badge
            </h2>

            <ImageGallery
              value={[form.image, ...form.images].filter(Boolean)}
              category={form.category}
              onChange={update => setForm(prev => {
                const urls = update([prev.image, ...prev.images].filter(Boolean))
                return { ...prev, image: urls[0] ?? '', images: urls.slice(1) }
              })}
            />

            <div>
              <label htmlFor="badge" className="label">Badge <span className="text-gray-400 font-normal">opcional</span></label>
              <select id="badge" value={form.badge} onChange={e => set('badge', e.target.value)} className="input">
                {BADGES.map(b => (
                  <option key={b} value={b}>{b || '— Nenhum —'}</option>
                ))}
              </select>
            </div>
          </section>

          {/* Flags */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-4">Configurações</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={e => set('featured', e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Produto em destaque</p>
                  <p className="text-xs text-gray-400">Aparece na seção de destaques da homepage</p>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={e => set('active', e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Produto ativo</p>
                  <p className="text-xs text-gray-400">Desative para ocultar o produto do site sem excluir</p>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.soldOut}
                  onChange={e => set('soldOut', e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Produto esgotado</p>
                  <p className="text-xs text-gray-400">Mantém o produto visível, mas impede a compra</p>
                </div>
              </label>
            </div>
          </section>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          <div className="flex gap-3 pb-8">
            <Link
              href="/admin/dashboard"
              onClick={confirmLeave}
              className="flex-1 text-center border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition text-sm"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-3 rounded-lg transition text-sm"
            >
              <Save size={16} />
              {saving ? 'Salvando...' : mode === 'edit' ? 'Salvar Alterações' : 'Criar Produto'}
            </button>
          </div>
        </form>
      </main>

      <style jsx global>{`
        .label { display: block; font-size: 0.875rem; font-weight: 600; color: #374151; margin-bottom: 0.375rem; }
        .input { width: 100%; border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 0.625rem 0.875rem; font-size: 0.875rem; transition: all 0.15s; outline: none; }
        .input:focus { border-color: #f97316; box-shadow: 0 0 0 3px rgba(249,115,22,0.15); }
      `}</style>
    </div>
  )
}
