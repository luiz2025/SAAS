'use client'
import { useEffect, useState } from 'react'
import { Folder, Plus, Sparkles } from 'lucide-react'
import { Button, Card, Input, Textarea, SectionHeader } from '@/components/ui'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [niche, setNiche] = useState('')
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const fetch_ = async () => {
    const res = await fetch('/api/projects')
    if (res.ok) { const json = await res.json(); setProjects(json.projects || []) }
  }

  useEffect(() => { fetch_() }, [])

  const create = async () => {
    if (!name.trim()) return toast.error('Informe o nome do projeto')
    setLoading(true)
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description, niche }),
    })
    setLoading(false)
    if (res.ok) {
      toast.success('Projeto criado!')
      setShowForm(false); setName(''); setDescription(''); setNiche('')
      fetch_()
    } else toast.error('Erro ao criar projeto')
  }

  return (
    <div className="max-w-5xl mx-auto">
      <SectionHeader
        title="Projetos"
        description="Organize seus conteúdos por projeto ou campanha"
        action={<Button variant="primary" onClick={() => setShowForm(v => !v)}><Plus className="w-4 h-4" /> Novo projeto</Button>}
      />

      {showForm && (
        <Card className="p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Novo projeto</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <Input label="Nome do projeto" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: Lançamento Janeiro 2026" />
            <Input label="Nicho" value={niche} onChange={e => setNiche(e.target.value)} placeholder="Ex: emagrecimento" />
          </div>
          <Textarea label="Descrição (opcional)" value={description} onChange={e => setDescription(e.target.value)} placeholder="Descreva o objetivo deste projeto..." rows={2} className="mb-4" />
          <div className="flex gap-2">
            <Button variant="primary" loading={loading} onClick={create}><Sparkles className="w-4 h-4" /> Criar projeto</Button>
            <Button onClick={() => setShowForm(false)}>Cancelar</Button>
          </div>
        </Card>
      )}

      {projects.length === 0 && (
        <Card className="h-64 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <Folder className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <div className="text-sm mb-3">Nenhum projeto ainda</div>
            <Button variant="primary" onClick={() => setShowForm(true)}><Plus className="w-4 h-4" /> Criar primeiro projeto</Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-3 gap-4">
        {projects.map((p) => (
          <Card key={p.id} className="p-4 hover:border-violet-300 transition cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 bg-violet-50 rounded-lg flex items-center justify-center">
                <Folder className="w-5 h-5 text-violet-600" />
              </div>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Ativo</span>
            </div>
            <div className="text-sm font-semibold text-gray-800 mb-1">{p.name}</div>
            {p.description && <div className="text-xs text-gray-500 mb-2 line-clamp-2">{p.description}</div>}
            <div className="flex items-center justify-between text-[10px] text-gray-400">
              <span>{p.niche && `#${p.niche}`}</span>
              <span>{formatDate(p.createdAt)}</span>
            </div>
          </Card>
        ))}
        <div
          onClick={() => setShowForm(true)}
          className="border-2 border-dashed border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-violet-300 hover:bg-violet-50/30 transition min-h-[160px]"
        >
          <Plus className="w-8 h-8 text-gray-300" />
          <span className="text-sm text-gray-400">Novo projeto</span>
        </div>
      </div>
    </div>
  )
}
