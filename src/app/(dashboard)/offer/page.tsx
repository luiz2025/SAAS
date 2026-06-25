'use client'
import { useState } from 'react'
import { Gift, Sparkles, CheckCircle, Star, Shield } from 'lucide-react'
import { Button, Card, Input, Select, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'
import type { OfferData } from '@/types'

export default function OfferPage() {
  const [tema, setTema] = useState('')
  const [preco, setPreco] = useState('R$ 97')
  const [bonus, setBonus] = useState('3')
  const [garantia, setGarantia] = useState('30')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<OfferData | null>(null)

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o produto/tema')
    setLoading(true)
    try {
      const res = await fetch('/api/offer/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, preco, bonus: parseInt(bonus), garantia }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setData(json.data)
      toast.success('Oferta gerada!')
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <SectionHeader title="Gerador de Oferta Irresistível" description="Crie uma oferta completa com avatar, benefícios, bônus e garantia" />
      <div className="grid grid-cols-[280px_1fr] gap-6">
        <Card className="p-5 h-fit space-y-4">
          <Input label="Produto / Tema" value={tema} onChange={e => setTema(e.target.value)} placeholder="Ex: Curso de Copywriting..." />
          <Input label="Preço principal" value={preco} onChange={e => setPreco(e.target.value)} placeholder="R$ 97,00" />
          <Select label="Número de bônus" value={bonus} onChange={e => setBonus(e.target.value)}>
            <option value="3">3 bônus</option>
            <option value="5">5 bônus</option>
            <option value="7">7 bônus</option>
          </Select>
          <Select label="Garantia" value={garantia} onChange={e => setGarantia(e.target.value)}>
            <option value="7">7 dias</option>
            <option value="15">15 dias</option>
            <option value="30">30 dias</option>
          </Select>
          <Button variant="primary" className="w-full" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" /> Gerar Oferta com IA
          </Button>
        </Card>

        <div>
          {!data && !loading && (
            <Card className="h-80"><EmptyState icon={<Gift className="w-12 h-12" />} title="Sua oferta aparecerá aqui" /></Card>
          )}
          {loading && <Card className="p-6"><div className="space-y-4 animate-pulse">{Array.from({length:6}).map((_,i) => <div key={i} className="h-5 bg-gray-100 rounded" />)}</div></Card>}
          {data && !loading && (
            <div className="space-y-4">
              <Card className="p-5 bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0">
                <div className="text-xs font-medium text-violet-200 mb-1">Produto</div>
                <h2 className="text-xl font-bold mb-2">{data.nomeProduto}</h2>
                <p className="text-sm text-violet-100">{data.promessa}</p>
                <div className="mt-3 inline-block bg-white/20 rounded-lg px-4 py-2">
                  <span className="text-2xl font-bold">{preco}</span>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500" /> Benefícios
                  </div>
                  <ul className="space-y-2">
                    {data.beneficios?.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" /> {b}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700">
                    <Star className="w-4 h-4 text-amber-500" /> Avatar do cliente
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{data.avatar?.descricao}</p>
                  <div className="text-xs font-medium text-gray-500 mb-1">Dores:</div>
                  {data.avatar?.dores?.map((d, i) => <div key={i} className="text-xs text-red-500 mb-0.5">• {d}</div>)}
                </Card>
              </div>

              <Card className="p-4">
                <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700">
                  <Gift className="w-4 h-4 text-violet-500" /> Bônus
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {data.bonus?.map((b, i) => (
                    <div key={i} className="bg-violet-50 rounded-lg p-3 text-center">
                      <div className="text-xs font-semibold text-violet-700 mb-1">🎁 {b.nome}</div>
                      <div className="text-[10px] text-gray-500 mb-1">{b.descricao}</div>
                      <div className="text-xs font-bold text-violet-600">{b.valor}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4 bg-emerald-50 border-emerald-200">
                <div className="flex items-center gap-2">
                  <Shield className="w-8 h-8 text-emerald-600" />
                  <div>
                    <div className="text-sm font-semibold text-emerald-800">Garantia de {garantia} dias</div>
                    <div className="text-xs text-emerald-600">{data.garantia}</div>
                  </div>
                </div>
              </Card>

              {data.urgencia && (
                <Card className="p-4 bg-red-50 border-red-200">
                  <div className="text-xs font-semibold text-red-700 mb-1">🔥 Urgência</div>
                  <div className="text-sm text-red-600">{data.urgencia}</div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
