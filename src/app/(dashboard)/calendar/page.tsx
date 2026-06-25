'use client'
import { useState } from 'react'
import { Calendar, Sparkles, Video, Mail, MessageSquare, Instagram } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'
import type { CalendarDay } from '@/types'

const TYPE_ICONS: Record<string, any> = {
  POST: Instagram,
  VIDEO: Video,
  EMAIL: Mail,
  WHATSAPP: MessageSquare,
}

const TYPE_COLORS: Record<string, string> = {
  POST: 'bg-violet-50 text-violet-700',
  VIDEO: 'bg-blue-50 text-blue-700',
  EMAIL: 'bg-amber-50 text-amber-700',
  WHATSAPP: 'bg-emerald-50 text-emerald-700',
}

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export default function CalendarPage() {
  const [nicho, setNicho] = useState('')
  const [mes, setMes] = useState('Julho 2026')
  const [loading, setLoading] = useState(false)
  const [dias, setDias] = useState<CalendarDay[]>([])

  const generate = async () => {
    if (!nicho.trim()) return toast.error('Informe o nicho')
    setLoading(true)
    try {
      const res = await fetch('/api/calendar/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nicho, mes }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setDias(json.data.dias || [])
      toast.success('Calendário de 30 dias gerado!')
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  // Starting on Tuesday (index 2) for July 2026
  const startOffset = 2

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader title="Calendário de Conteúdo — 30 dias" description="Planejamento completo com posts, vídeos, emails e WhatsApp" />
      <Card className="p-4 mb-6">
        <div className="flex gap-3 items-end">
          <Input label="Nicho / Produto" value={nicho} onChange={e => setNicho(e.target.value)} placeholder="Ex: emagrecimento, renda extra..." className="flex-1" />
          <Select label="Mês" value={mes} onChange={e => setMes(e.target.value)} className="w-44">
            <option>Julho 2026</option>
            <option>Agosto 2026</option>
            <option>Setembro 2026</option>
          </Select>
          <Button variant="primary" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" /> Gerar calendário
          </Button>
        </div>
      </Card>

      {dias.length === 0 && !loading && (
        <Card className="h-64"><EmptyState icon={<Calendar className="w-12 h-12" />} title="Calendário aparecerá aqui" description="Informe o nicho e gere seu planejamento de 30 dias" /></Card>
      )}

      {loading && (
        <div className="grid grid-cols-7 gap-2">
          {DAYS.map(d => <div key={d} className="text-center text-xs font-semibold text-gray-400 py-2">{d}</div>)}
          {Array.from({length:35}).map((_,i) => <div key={i} className="h-20 bg-gray-100 animate-pulse rounded-lg" />)}
        </div>
      )}

      {dias.length > 0 && !loading && (
        <>
          <div className="grid grid-cols-7 gap-2 mb-2">
            {DAYS.map(d => <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({length: startOffset}).map((_,i) => <div key={`blank-${i}`} />)}
            {dias.map((dia) => (
              <div key={dia.dia} className="min-h-[80px] bg-white border border-gray-200 rounded-xl p-2 hover:border-violet-300 transition">
                <div className="text-xs font-semibold text-gray-400 mb-1.5">{dia.dia}</div>
                <div className="space-y-1">
                  {dia.conteudos?.slice(0, 2).map((c, i) => {
                    const Icon = TYPE_ICONS[c.tipo] || Instagram
                    return (
                      <div key={i} className={`text-[9px] rounded px-1 py-0.5 flex items-center gap-1 ${TYPE_COLORS[c.tipo] || 'bg-gray-50 text-gray-600'}`}>
                        <Icon className="w-2.5 h-2.5 flex-shrink-0" />
                        <span className="truncate">{c.tema?.slice(0, 18) || c.tipo}</span>
                      </div>
                    )
                  })}
                  {(dia.conteudos?.length || 0) > 2 && (
                    <div className="text-[9px] text-gray-400">+{dia.conteudos.length - 2}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-4 flex-wrap">
            {Object.entries(TYPE_COLORS).map(([type, cls]) => {
              const Icon = TYPE_ICONS[type] || Instagram
              return (
                <div key={type} className="flex items-center gap-1.5">
                  <div className={`w-5 h-5 rounded flex items-center justify-center ${cls}`}><Icon className="w-3 h-3" /></div>
                  <span className="text-xs text-gray-500">{type}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
