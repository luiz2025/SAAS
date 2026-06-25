'use client'
import { useState } from 'react'
import { Instagram, Sparkles, Copy, Hash } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState, Badge } from '@/components/ui'
import toast from 'react-hot-toast'

const PLATFORM_COLORS: Record<string, string> = {
  Instagram: 'bg-pink-50 border-pink-200',
  TikTok: 'bg-cyan-50 border-cyan-200',
  Facebook: 'bg-blue-50 border-blue-200',
}

export default function PostsPage() {
  const [tema, setTema] = useState('')
  const [plataforma, setPlataforma] = useState('Todas as plataformas')
  const [loading, setLoading] = useState(false)
  const [posts, setPosts] = useState<any[]>([])
  const [filter, setFilter] = useState('Todos')

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o tema')
    setLoading(true)
    try {
      const res = await fetch('/api/posts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, plataforma, quantidade: 30 }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setPosts(json.data.posts || [])
      toast.success(`${json.data.posts?.length} posts gerados!`)
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const copyPost = (post: any) => {
    navigator.clipboard.writeText(`${post.gancho}\n\n${post.legenda}\n\n${post.cta}\n\n${post.hashtags?.map((h: string) => `#${h}`).join(' ')}`)
    toast.success('Post copiado!')
  }

  const platforms = ['Todos', 'Instagram', 'TikTok', 'Facebook']
  const filtered = filter === 'Todos' ? posts : posts.filter((_, i) => {
    const plats = ['Instagram', 'TikTok', 'Facebook']
    return plats[i % 3] === filter
  })

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader
        title="Posts Social Media"
        description="Gere 30 posts com gancho, legenda e CTA para Instagram, TikTok e Facebook"
        action={
          <div className="flex items-center gap-2">
            <Input value={tema} onChange={e => setTema(e.target.value)} placeholder="Tema dos posts..." className="w-64" />
            <Select value={plataforma} onChange={e => setPlataforma(e.target.value)} className="w-48">
              <option>Todas as plataformas</option>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>Facebook</option>
            </Select>
            <Button variant="primary" loading={loading} onClick={generate}>
              <Sparkles className="w-4 h-4" /> Gerar 30 posts
            </Button>
          </div>
        }
      />

      {posts.length > 0 && (
        <div className="flex gap-2 mb-4">
          {platforms.map(p => (
            <button key={p} onClick={() => setFilter(p)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${filter === p ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{p}</button>
          ))}
          <span className="ml-auto text-xs text-gray-400 self-center">{filtered.length} posts</span>
        </div>
      )}

      {posts.length === 0 && !loading && (
        <Card className="h-64"><EmptyState icon={<Instagram className="w-12 h-12" />} title="Posts aparecerão aqui" description="Informe o tema e clique em Gerar" /></Card>
      )}
      {loading && (
        <div className="grid grid-cols-3 gap-4">
          {Array.from({length:9}).map((_,i) => <Card key={i} className="p-4 h-48 animate-pulse"><div className="h-3 bg-gray-100 rounded w-1/3 mb-3" /><div className="space-y-2">{Array.from({length:4}).map((_,j) => <div key={j} className="h-3 bg-gray-100 rounded" />)}</div></Card>)}
        </div>
      )}
      {filtered.length > 0 && !loading && (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((post, i) => {
            const plats = ['Instagram', 'TikTok', 'Facebook']
            const plat = plats[i % 3]
            return (
              <Card key={i} className={`p-4 border ${PLATFORM_COLORS[plat] || ''}`}>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={plat === 'Instagram' ? 'danger' : plat === 'TikTok' ? 'violet' : 'default'}>{plat} • #{i+1}</Badge>
                  <button onClick={() => copyPost(post)} className="text-gray-400 hover:text-gray-600 transition"><Copy className="w-3.5 h-3.5" /></button>
                </div>
                <p className="text-xs font-semibold text-gray-800 mb-2 leading-snug">{post.gancho}</p>
                <p className="text-xs text-gray-600 mb-2 leading-relaxed line-clamp-3">{post.legenda}</p>
                <p className="text-xs text-violet-600 font-medium mb-2">{post.cta}</p>
                {post.hashtags?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {post.hashtags.slice(0,3).map((h: string, j: number) => (
                      <span key={j} className="text-[10px] text-gray-400 flex items-center gap-0.5"><Hash className="w-2.5 h-2.5" />{h}</span>
                    ))}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
