'use client'
import { useState } from 'react'
import { BookOpen, Download, Save, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { Button, Card, Input, Select, Chip, SectionHeader, EmptyState } from '@/components/ui'
import toast from 'react-hot-toast'
import type { EbookData } from '@/types'

const TEMAS = [
  '🔥 Emagrecimento rápido', '💰 Renda extra online', '📱 Marketing digital',
  '🧘 Mindfulness', '💳 Finanças pessoais', '❤️ Relacionamentos',
  '⚡ Produtividade', '🌟 Autoconhecimento', '💪 Fitness',
  '🚀 Empreendedorismo', '🥗 Receitas saudáveis', '🎬 Criação de conteúdo',
]

export default function EbookPage() {
  const [tema, setTema] = useState('')
  const [publico, setPublico] = useState('Público geral')
  const [tom, setTom] = useState('Motivacional e direto')
  const [capitulos, setCapitulos] = useState('10')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<EbookData | null>(null)
  const [expanded, setExpanded] = useState<number | null>(0)

  const generate = async () => {
    if (!tema.trim()) return toast.error('Informe o tema do e-book')
    setLoading(true)
    try {
      const res = await fetch('/api/ebook/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tema, publico, tom, capitulos: parseInt(capitulos) }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setData(json.data)
      toast.success('E-book gerado com sucesso!')
    } catch (e: any) {
      toast.error(e.message || 'Erro ao gerar')
    } finally {
      setLoading(false)
    }
  }

  const handleExport = (format: string) => {
    if (!data) return
    const text = `# ${data.titulo}\n## ${data.subtitulo}\n\n${data.introducao}\n\n${data.capitulos.map(c => `## Capítulo ${c.numero}: ${c.titulo}\n\n${c.conteudo}`).join('\n\n')}\n\n## Conclusão\n${data.conclusao}\n\n---\n${data.cta}`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.titulo}.${format === 'docx' ? 'txt' : 'txt'}`
    a.click()
    toast.success(`Exportado como ${format.toUpperCase()}`)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader
        title="Gerador de E-book"
        description="Insira um tema e a IA cria um e-book completo com título, sumário e capítulos"
      />
      <div className="grid grid-cols-[320px_1fr] gap-6">
        {/* Form */}
        <Card className="p-5 h-fit">
          <div className="space-y-4">
            <Input
              label="Tema do e-book"
              value={tema}
              onChange={e => setTema(e.target.value)}
              placeholder="Ex: Como emagrecer 10kg em 60 dias..."
            />
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">Temas pré-configurados</label>
              <div className="flex flex-wrap gap-1.5">
                {TEMAS.map(t => (
                  <Chip
                    key={t}
                    active={tema === t.replace(/^.{2} /, '')}
                    onClick={() => setTema(t.replace(/^.{2} /, ''))}
                  >
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
            <Select label="Público-alvo" value={publico} onChange={e => setPublico(e.target.value)}>
              <option>Público geral</option>
              <option>Mulheres 25-40 anos</option>
              <option>Homens empreendedores</option>
              <option>Jovens universitários</option>
              <option>Profissionais CLT</option>
              <option>Mães e pais</option>
            </Select>
            <Select label="Tom de voz" value={tom} onChange={e => setTom(e.target.value)}>
              <option>Motivacional e direto</option>
              <option>Científico e confiável</option>
              <option>Descontraído e próximo</option>
              <option>Formal e profissional</option>
            </Select>
            <Select label="Capítulos" value={capitulos} onChange={e => setCapitulos(e.target.value)}>
              <option value="5">5 capítulos (mini)</option>
              <option value="10">10 capítulos (padrão)</option>
              <option value="15">15 capítulos (completo)</option>
            </Select>
            <Button variant="primary" className="w-full" loading={loading} onClick={generate}>
              <Sparkles className="w-4 h-4" />
              {loading ? 'Gerando e-book...' : 'Gerar E-book com IA'}
            </Button>
          </div>
        </Card>

        {/* Output */}
        <div>
          {!data && !loading && (
            <Card className="h-80">
              <EmptyState
                icon={<BookOpen className="w-12 h-12" />}
                title="Seu e-book aparecerá aqui"
                description="Preencha o tema e clique em Gerar"
              />
            </Card>
          )}
          {loading && (
            <Card className="p-6">
              <div className="space-y-3 animate-pulse">
                <div className="h-6 bg-gray-100 rounded-lg w-3/4" />
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-px bg-gray-100 my-4" />
                {Array.from({length:5}).map((_,i) => <div key={i} className="h-4 bg-gray-100 rounded w-full" />)}
              </div>
            </Card>
          )}
          {data && !loading && (
            <Card className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{data.titulo}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">{data.subtitulo}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button size="sm" onClick={() => handleExport('pdf')}><Download className="w-3 h-3" /> PDF</Button>
                  <Button size="sm" onClick={() => handleExport('docx')}><Download className="w-3 h-3" /> DOCX</Button>
                </div>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-600 uppercase">Introdução</div>
                  <div className="p-4 text-sm text-gray-700 leading-relaxed">{data.introducao}</div>
                </div>
                {data.capitulos?.map((cap, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition text-left"
                      onClick={() => setExpanded(expanded === i ? null : i)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-violet-100 text-violet-700 text-xs font-semibold flex items-center justify-center flex-shrink-0">{cap.numero}</span>
                        <span className="text-sm font-medium text-gray-700">{cap.titulo}</span>
                      </div>
                      {expanded === i ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    {expanded === i && (
                      <div className="p-4 text-sm text-gray-600 leading-relaxed">{cap.conteudo}</div>
                    )}
                  </div>
                ))}
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-600 uppercase">Conclusão</div>
                  <div className="p-4 text-sm text-gray-700 leading-relaxed">{data.conclusao}</div>
                </div>
                <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
                  <div className="text-xs font-semibold text-violet-700 uppercase mb-1">Chamada para ação</div>
                  <div className="text-sm text-violet-800">{data.cta}</div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
