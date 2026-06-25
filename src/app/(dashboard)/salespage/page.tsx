'use client'
import { useState } from 'react'
import { Layout, Sparkles, CheckCircle, Copy } from 'lucide-react'
import { Button, Card, Input, Textarea, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'
import type { SalespageData } from '@/types'

export default function SalespagePage() {
  const [produto, setProduto] = useState('')
  const [promessa, setPromessa] = useState('')
  const [template, setTemplate] = useState('Clássico de infoproduto')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<SalespageData | null>(null)

  const generate = async () => {
    if (!produto.trim()) return toast.error('Informe o produto')
    setLoading(true)
    try {
      const res = await fetch('/api/salespage/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ produto, promessa }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setData(json.data)
      toast.success('Página gerada!')
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const copyHTML = () => {
    if (!data) return
    const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${data.headline}</title></head><body style="font-family:sans-serif;max-width:800px;margin:0 auto;padding:2rem"><h1>${data.headline}</h1><h2>${data.subheadline}</h2><h3>O Problema</h3><p>${data.problema}</p><h3>A Solução</h3><p>${data.solucao}</p><h3>Benefícios</h3><ul>${data.beneficios.map(b => `<li>${b}</li>`).join('')}</ul><h3>FAQ</h3>${data.faq.map(f => `<strong>${f.pergunta}</strong><p>${f.resposta}</p>`).join('')}<div style="text-align:center;padding:2rem;background:#6C5CE7;color:white;border-radius:12px"><p style="font-size:1.5rem">${data.preco?.por}</p><button style="background:white;color:#6C5CE7;border:none;padding:1rem 2rem;border-radius:8px;font-size:1.1rem;cursor:pointer">${data.cta}</button><p>${data.garantia}</p></div></body></html>`
    navigator.clipboard.writeText(html)
    toast.success('HTML copiado!')
  }

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader title="Página de Vendas" description="Gere uma página completa com headline, benefícios, FAQ e CTA" />
      <div className="grid grid-cols-[300px_1fr] gap-6">
        <Card className="p-5 h-fit space-y-4">
          <Input label="Nome do produto" value={produto} onChange={e => setProduto(e.target.value)} placeholder="Ex: Método Emagrecimento Total" />
          <Textarea label="Promessa principal" value={promessa} onChange={e => setPromessa(e.target.value)} placeholder="O que o cliente vai conquistar..." rows={3} />
          <Select label="Template" value={template} onChange={e => setTemplate(e.target.value)}>
            <option>Clássico de infoproduto</option>
            <option>VSL (vídeo de vendas)</option>
            <option>Carta de vendas longa</option>
            <option>Landing page minimalista</option>
          </Select>
          <Button variant="primary" className="w-full" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" />
            {loading ? 'Gerando página...' : 'Gerar com IA'}
          </Button>
          {data && <Button className="w-full" onClick={copyHTML}><Copy className="w-4 h-4" /> Copiar HTML</Button>}
        </Card>

        <div>
          {!data && !loading && (
            <Card className="h-80"><EmptyState icon={<Layout className="w-12 h-12" />} title="Sua página aparecerá aqui" /></Card>
          )}
          {loading && <Card className="p-6"><div className="space-y-4 animate-pulse">{Array.from({length:6}).map((_,i) => <div key={i} className="h-5 bg-gray-100 rounded w-full" />)}</div></Card>}
          {data && !loading && (
            <div className="space-y-4">
              {/* Preview card */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white text-center">
                <div className="text-xs uppercase tracking-widest text-gray-400 mb-3">🔥 Oferta especial</div>
                <h1 className="text-2xl font-bold mb-3 leading-tight">{data.headline}</h1>
                <p className="text-gray-300 mb-6">{data.subheadline}</p>
                <div className="inline-block bg-white/10 rounded-xl px-6 py-3 mb-4">
                  <div className="text-xs text-gray-400">De {data.preco?.de} por apenas</div>
                  <div className="text-3xl font-bold">{data.preco?.por}</div>
                </div>
                <div><button className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-xl font-semibold text-sm transition">{data.cta}</button></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase mb-3">Benefícios</div>
                  <ul className="space-y-2">{data.beneficios?.slice(0,5).map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}</ul>
                </Card>
                <Card className="p-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase mb-3">FAQ</div>
                  <div className="space-y-3">{data.faq?.slice(0,3).map((f, i) => (
                    <div key={i}>
                      <div className="text-xs font-medium text-gray-800">{f.pergunta}</div>
                      <div className="text-xs text-gray-500 mt-1">{f.resposta}</div>
                    </div>
                  ))}</div>
                </Card>
              </div>
              <Card className="p-4 border-emerald-200 bg-emerald-50">
                <div className="text-xs font-semibold text-emerald-700 mb-1">🛡️ Garantia</div>
                <div className="text-sm text-emerald-800">{data.garantia}</div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
