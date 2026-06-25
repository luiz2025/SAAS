'use client'
import { useState } from 'react'
import { MessageSquare, Sparkles, Copy } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'

export default function WhatsAppPage() {
  const [tema, setTema] = useState('')
  const [tipo, setTipo] = useState('fechamento')
  const [loading, setLoading] = useState(false)
  const [msgs, setMsgs] = useState<any[]>([])

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o produto/nicho')
    setLoading(true)
    try {
      const res = await fetch('/api/whatsapp/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, tipo, quantidade: 20 }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setMsgs(json.data.mensagens || [])
      toast.success(`${json.data.mensagens?.length} mensagens geradas!`)
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const TIPO_LABELS: Record<string, string> = { fechamento: 'Fechamento', recuperacao: 'Recuperação', relacionamento: 'Relacionamento' }

  return (
    <div className="max-w-5xl mx-auto">
      <SectionHeader title="WhatsApp Marketing" description="Gere 20 mensagens de fechamento, recuperação e relacionamento" />
      <Card className="p-4 mb-6">
        <div className="flex gap-3 items-end">
          <Input label="Produto / Nicho" value={tema} onChange={e => setTema(e.target.value)} placeholder="Ex: Curso de Marketing Digital..." className="flex-1" />
          <Select label="Tipo" value={tipo} onChange={e => setTipo(e.target.value)} className="w-48">
            <option value="fechamento">Fechamento (venda)</option>
            <option value="recuperacao">Recuperação</option>
            <option value="relacionamento">Relacionamento</option>
          </Select>
          <Button variant="primary" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" /> Gerar 20 mensagens
          </Button>
        </div>
      </Card>

      {msgs.length === 0 && !loading && (
        <Card className="h-64"><EmptyState icon={<MessageSquare className="w-12 h-12" />} title="Mensagens aparecerão aqui" /></Card>
      )}
      {loading && (
        <div className="space-y-3">{Array.from({length:5}).map((_,i) => <Card key={i} className="p-4 h-24 animate-pulse"><div className="h-3 bg-gray-100 rounded w-1/4 mb-2" /><div className="h-3 bg-gray-100 rounded w-full" /><div className="h-3 bg-gray-100 rounded w-3/4 mt-1" /></Card>)}</div>
      )}
      {msgs.length > 0 && !loading && (
        <div className="space-y-3">
          {msgs.map((msg, i) => (
            <Card key={i} className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase">{TIPO_LABELS[tipo] || tipo} • Msg {i+1}</span>
                <button onClick={() => { navigator.clipboard.writeText(msg.mensagem); toast.success('Copiado!') }} className="text-gray-400 hover:text-gray-600">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{msg.mensagem}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
