'use client'
import { useState } from 'react'
import { Video, Sparkles, Download, Camera, Lightbulb, Heart } from 'lucide-react'
import { Button, Card, Input, Select, Chip, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'
import type { VideoData } from '@/types'

export default function VideoPage() {
  const [tema, setTema] = useState('')
  const [duracao, setDuracao] = useState('60s')
  const [formato, setFormato] = useState('9:16 (Vertical)')
  const [gerador, setGerador] = useState('Veo (Google)')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<VideoData | null>(null)

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o tema do vídeo')
    setLoading(true)
    try {
      const res = await fetch('/api/video/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, duracao, formato }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setData(json.data)
      toast.success('Roteiro gerado!')
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader title="Gerador de Vídeo" description="Roteiro em 5 cenas com narração, texto na tela, prompt cinematográfico e movimentos de câmera" />
      <div className="grid grid-cols-[300px_1fr] gap-6">
        <Card className="p-5 h-fit space-y-4">
          <Input label="Tema do vídeo" value={tema} onChange={e => setTema(e.target.value)} placeholder="Ex: Como ganhar R$5.000 online..." />
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">Duração</label>
            <div className="flex gap-2">
              {['15s', '30s', '60s'].map(d => (
                <Chip key={d} active={duracao === d} onClick={() => setDuracao(d)}>{d}</Chip>
              ))}
            </div>
          </div>
          <Select label="Formato" value={formato} onChange={e => setFormato(e.target.value)}>
            <option>9:16 (Vertical)</option>
            <option>16:9 (YouTube)</option>
            <option>1:1 (Feed)</option>
          </Select>
          <Select label="Gerador de cenas" value={gerador} onChange={e => setGerador(e.target.value)}>
            <option>Veo (Google)</option>
            <option>Kling AI</option>
            <option>Runway Gen-3</option>
            <option>Pika Labs</option>
          </Select>
          <Select label="Voz (ElevenLabs)">
            <option>Ana — feminino, brasileiro</option>
            <option>Carlos — masculino</option>
            <option>Júlia — jovem</option>
          </Select>
          <Select label="Música de fundo">
            <option>Motivacional épico</option>
            <option>Lo-fi relaxante</option>
            <option>Corporativo</option>
            <option>Sem música</option>
          </Select>
          <Button variant="primary" className="w-full" loading={loading} onClick={generate}>
            <Sparkles className="w-4 h-4" />
            {loading ? 'Criando roteiro...' : 'Gerar Vídeo com IA'}
          </Button>
        </Card>

        <div>
          {!data && !loading && (
            <Card className="h-80"><EmptyState icon={<Video className="w-12 h-12" />} title="Roteiro em 5 cenas aparecerá aqui" description="Gancho → Problema → Solução → Benefícios → CTA" /></Card>
          )}
          {loading && (
            <Card className="p-6">
              <div className="space-y-4">
                {Array.from({length:5}).map((_,i) => (
                  <div key={i} className="flex gap-3 animate-pulse">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-100 rounded w-1/3" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
          {data && !loading && (
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-base font-semibold text-gray-900">{data.titulo}</h2>
                  <Button size="sm"><Download className="w-3 h-3" /> Exportar roteiro</Button>
                </div>
                <p className="text-xs text-gray-500 mb-2">{data.descricao}</p>
                <div className="flex flex-wrap gap-1">
                  {data.hashtags?.map((h, i) => (
                    <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">#{h}</span>
                  ))}
                </div>
              </Card>
              <div className="space-y-3">
                {data.cenas?.map((cena, i) => (
                  <Card key={i} className="p-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-violet-600 text-white rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0">0{i+1}</div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-gray-800 mb-2">{cena.nome}</div>
                        <div className="text-sm text-gray-600 mb-3 leading-relaxed">{cena.narracao}</div>
                        <div className="bg-gray-900 text-white text-xs font-bold px-3 py-2 rounded-lg mb-3 tracking-wide">{cena.textoTela}</div>
                        <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3 mb-2 leading-relaxed italic">{cena.promptCinematografico}</div>
                        <div className="flex flex-wrap gap-2">
                          <span className="flex items-center gap-1 text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-full"><Camera className="w-3 h-3" />{cena.movimentoCamera}</span>
                          <span className="flex items-center gap-1 text-[10px] bg-amber-50 text-amber-600 px-2 py-1 rounded-full"><Lightbulb className="w-3 h-3" />{cena.iluminacao}</span>
                          <span className="flex items-center gap-1 text-[10px] bg-pink-50 text-pink-600 px-2 py-1 rounded-full"><Heart className="w-3 h-3" />{cena.emocao}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
