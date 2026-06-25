'use client'
import { useState } from 'react'
import { Mail, Sparkles, Copy, ChevronDown, ChevronUp } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'

export default function EmailPage() {
  const [produto, setProduto] = useState('')
  const [tipo, setTipo] = useState('nutrição')
  const [quantidade, setQuantidade] = useState('10')
  const [loading, setLoading] = useState(false)
  const [emails, setEmails] = useState<any[]>([])
  const [expanded, setExpanded] = useState<number | null>(0)

  const generate = async () => {
    if (!produto.trim()) return toast.error('Informe o produto')
    setLoading(true)
    try {
      const res = await fetch('/api/email/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ produto, tipo, quantidade: parseInt(quantidade) }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setEmails(json.data.emails || [])
      toast.success(`${json.data.emails?.length} emails gerados!`)
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const copy = (email: any) => {
    navigator.clipboard.writeText(`Assunto: ${email.assunto}\n\n${email.corpo.replace(/<[^>]+>/g, '')}`)
    toast.success('Email copiado!')
  }

  const TYPE_COLOR: Record<string, string> = {
    'nutrição': 'bg-emerald-50 text-emerald-700',
    'venda': 'bg-violet-50 text-violet-700',
    'recuperação': 'bg-amber-50 text-amber-700',
  }

  return (
    <div className="max-w-5xl mx-auto">
      <SectionHeader title="Email Marketing" description="Gere sequências completas de nutrição, venda e recuperação" />
      <Card className="p-4 mb-6">
        <div className="flex gap-3 items-end">
          <Input label="Produto" value={produto} onChange={e => setProduto(e.target.value)} placeholder="Nome do produto..." className="flex-1" />
          <Select label="Tipo de sequência" value={tipo} onChange={e => setTipo(e.target.value)} className="w-48">
            <option value="nutrição">Nutrição</option>
            <option value="venda">Venda</option>
            <option value="recuperação">Recuperação</option>
          </Select>
          <Select label="Quantidade" value={quantidade} onChange={e => setQuantidade(e.target.value)} className="w-36">
            <option value="5">5 emails</option>
            <option value="10">10 emails</option>
            <option value="15">15 emails</option>
          </Select>
          <Button variant="primary" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" /> Gerar emails
          </Button>
        </div>
      </Card>

      {emails.length === 0 && !loading && (
        <Card className="h-64"><EmptyState icon={<Mail className="w-12 h-12" />} title="Emails aparecerão aqui" description="Configure e clique em Gerar" /></Card>
      )}
      {loading && (
        <div className="space-y-3">{Array.from({length:4}).map((_,i) => <Card key={i} className="p-4 h-20 animate-pulse"><div className="h-3 bg-gray-100 rounded w-1/3 mb-2" /><div className="h-3 bg-gray-100 rounded w-3/4" /></Card>)}</div>
      )}
      {emails.length > 0 && !loading && (
        <div className="space-y-3">
          {emails.map((email, i) => (
            <Card key={i} className="overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition"
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${TYPE_COLOR[tipo] || 'bg-gray-100 text-gray-600'}`}>{tipo} #{i+1}</span>
                  <span className="text-sm font-medium text-gray-800">{email.assunto}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={e => { e.stopPropagation(); copy(email) }} className="text-gray-400 hover:text-gray-600"><Copy className="w-3.5 h-3.5" /></button>
                  {expanded === i ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </div>
              </button>
              {expanded === i && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <div className="text-xs text-gray-400 pt-3 pb-2">Preview: {email.preheader}</div>
                  <div
                    className="text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: email.corpo || '' }}
                  />
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
