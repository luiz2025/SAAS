'use client'
import { useEffect, useState } from 'react'
import { Library, BookOpen, Video, Image, Instagram, Mail, MessageSquare, Calendar, Gift, Layout, Trash2, Download } from 'lucide-react'
import { Button, Card, Badge, SectionHeader } from '@/components/ui'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'

const TYPE_META: Record<string, { label: string; icon: any; color: string; badge: any }> = {
  EBOOK:     { label: 'E-book',        icon: BookOpen,     color: 'bg-violet-50', badge: 'violet' },
  OFFER:     { label: 'Oferta',        icon: Gift,         color: 'bg-amber-50',  badge: 'warning' },
  SALESPAGE: { label: 'Pág. Vendas',   icon: Layout,       color: 'bg-emerald-50',badge: 'success' },
  POST:      { label: 'Posts',         icon: Instagram,    color: 'bg-pink-50',   badge: 'danger' },
  VIDEO:     { label: 'Vídeo',         icon: Video,        color: 'bg-blue-50',   badge: 'default' },
  IMAGE:     { label: 'Imagens',       icon: Image,        color: 'bg-cyan-50',   badge: 'default' },
  WHATSAPP:  { label: 'WhatsApp',      icon: MessageSquare,color: 'bg-green-50',  badge: 'success' },
  EMAIL:     { label: 'Email',         icon: Mail,         color: 'bg-orange-50', badge: 'warning' },
  CALENDAR:  { label: 'Calendário',    icon: Calendar,     color: 'bg-rose-50',   badge: 'danger' },
}

const FILTERS = ['Todos', 'EBOOK', 'SALESPAGE', 'POST', 'VIDEO', 'EMAIL', 'WHATSAPP', 'IMAGE', 'CALENDAR']

export default function LibraryPage() {
  const [contents, setContents] = useState<any[]>([])
  const [filter, setFilter] = useState('Todos')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchContents = async () => {
    setLoading(true)
    const type = filter === 'Todos' ? '' : filter
    const res = await fetch(`/api/library?type=${type}`)
    const json = await res.json()
    setContents(json.contents || [])
    setLoading(false)
  }

  useEffect(() => { fetchContents() }, [filter])

  const deleteContent = async (id: string) => {
    if (!confirm('Excluir este conteúdo?')) return
    await fetch('/api/library', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    toast.success('Excluído!')
    fetchContents()
  }

  const downloadContent = (content: any) => {
    const text = JSON.stringify(content.body, null, 2)
    const blob = new Blob([text], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${content.title}.json`
    a.click()
    toast.success('Baixado!')
  }

  const filtered = contents.filter(c => c.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader
        title="Biblioteca"
        description="Todos os conteúdos gerados organizados em um só lugar"
        action={<input className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 w-56" placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />}
      />

      <div className="flex gap-2 mb-6 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${filter === f ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'}`}
          >
            {TYPE_META[f]?.label || f}
          </button>
        ))}
      </div>

      {loading && (
        <div className="grid grid-cols-4 gap-4">{Array.from({length:8}).map((_,i) => <Card key={i} className="h-40 animate-pulse" />)}</div>
      )}

      {!loading && filtered.length === 0 && (
        <Card className="h-64 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <Library className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <div className="text-sm">Nenhum conteúdo encontrado</div>
          </div>
        </Card>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-4 gap-4">
          {filtered.map((c) => {
            const meta = TYPE_META[c.type] || TYPE_META['EBOOK']
            const Icon = meta.icon
            return (
              <Card key={c.id} className="overflow-hidden hover:border-violet-300 transition group">
                <div className={`h-20 flex items-center justify-center ${meta.color}`}>
                  <Icon className="w-8 h-8 text-gray-400" />
                </div>
                <div className="p-3">
                  <div className="mb-1">
                    <Badge variant={meta.badge as any}>{meta.label}</Badge>
                  </div>
                  <div className="text-xs font-medium text-gray-800 mb-1 line-clamp-2">{c.title}</div>
                  <div className="text-[10px] text-gray-400">{formatDate(c.createdAt)}</div>
                  <div className="flex gap-1 mt-2 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => downloadContent(c)} className="flex-1 flex items-center justify-center gap-1 text-[10px] bg-gray-50 hover:bg-gray-100 rounded py-1 transition text-gray-600">
                      <Download className="w-3 h-3" /> Baixar
                    </button>
                    <button onClick={() => deleteContent(c.id)} className="flex-1 flex items-center justify-center gap-1 text-[10px] bg-red-50 hover:bg-red-100 rounded py-1 transition text-red-500">
                      <Trash2 className="w-3 h-3" /> Excluir
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
