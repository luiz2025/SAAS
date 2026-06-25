'use client'
import { useState } from 'react'
import { Image as ImageIcon, Sparkles, Copy, Wand2 } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'

export default function ImagesPage() {
  const [tema, setTema] = useState('')
  const [estilo, setEstilo] = useState('Realista')
  const [quantidade, setQuantidade] = useState('20')
  const [loading, setLoading] = useState(false)
  const [prompts, setPrompts] = useState<any[]>([])

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o tema')
    setLoading(true)
    try {
      const res = await fetch('/api/images/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, estilo, quantidade: parseInt(quantidade) }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setPrompts(json.data.prompts || [])
      toast.success(`${json.data.prompts?.length} prompts gerados!`)
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const copy = (prompt: string) => {
    navigator.clipboard.writeText(prompt)
    toast.success('Prompt copiado!')
  }

  return (
    <div className="max-w-5xl mx-auto">
      <SectionHeader title="Gerador de Imagens" description="Gere prompts cinematográficos prontos para DALL-E, Midjourney e Stable Diffusion" />
      <Card className="p-4 mb-6">
        <div className="flex gap-3 items-end">
          <Input label="Tema das imagens" value={tema} onChange={e => setTema(e.target.value)} placeholder="Ex: fitness, motivação, emagrecimento..." className="flex-1" />
          <Select label="Estilo" value={estilo} onChange={e => setEstilo(e.target.value)} className="w-40">
            <option>Realista</option>
            <option>Ilustração</option>
            <option>Minimalista</option>
            <option>Cinematic</option>
            <option>Cartoon</option>
          </Select>
          <Select label="Quantidade" value={quantidade} onChange={e => setQuantidade(e.target.value)} className="w-36">
            <option value="10">10 prompts</option>
            <option value="20">20 prompts</option>
            <option value="50">50 prompts</option>
            <option value="100">100 prompts</option>
          </Select>
          <Button variant="primary" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" /> Gerar prompts
          </Button>
        </div>
      </Card>

      {prompts.length === 0 && !loading && (
        <Card className="h-64"><EmptyState icon={<ImageIcon className="w-12 h-12" />} title="Prompts de imagem aparecerão aqui" description="Use-os em DALL-E, Midjourney ou Stable Diffusion" /></Card>
      )}
      {loading && (
        <div className="grid grid-cols-2 gap-3">{Array.from({length:6}).map((_,i) => <Card key={i} className="p-4 h-24 animate-pulse"><div className="h-3 bg-gray-100 rounded w-1/4 mb-2" /><div className="h-3 bg-gray-100 rounded w-full" /><div className="h-3 bg-gray-100 rounded w-3/4 mt-1" /></Card>)}</div>
      )}
      {prompts.length > 0 && !loading && (
        <div className="grid grid-cols-2 gap-3">
          {prompts.map((p, i) => (
            <Card key={i} className="p-4 hover:border-violet-300 transition group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-semibold text-gray-400 uppercase">Prompt #{i+1} · {p.uso || estilo}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => copy(p.prompt)} className="text-gray-400 hover:text-violet-600 transition" title="Copiar prompt">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button className="text-gray-400 hover:text-violet-600 transition" title="Gerar imagem">
                    <Wand2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{p.prompt}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
