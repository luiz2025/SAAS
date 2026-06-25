'use client'
import Link from 'next/link'
import { BookOpen, Gift, Layout, Instagram, Video, Image, MessageSquare, Mail, Calendar, Library, TrendingUp, Sparkles } from 'lucide-react'
import { Card, Badge } from '@/components/ui'
import { formatDate } from '@/lib/utils'

const MODULES = [
  { href: '/ebook', icon: BookOpen, label: 'E-book', desc: 'Título, 10 capítulos, PDF/DOCX/EPUB', color: 'bg-violet-50', iconColor: 'text-violet-600' },
  { href: '/salespage', icon: Layout, label: 'Página de Vendas', desc: 'Headline, benefícios, FAQ, CTA', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  { href: '/posts', icon: Instagram, label: 'Posts Social', desc: '30 posts para Instagram, TikTok, Facebook', color: 'bg-orange-50', iconColor: 'text-orange-500' },
  { href: '/video', icon: Video, label: 'Vídeo', desc: 'Roteiro em 5 cenas + ElevenLabs', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { href: '/whatsapp', icon: MessageSquare, label: 'WhatsApp', desc: '60 mensagens de vendas prontas', color: 'bg-green-50', iconColor: 'text-green-600' },
  { href: '/email', icon: Mail, label: 'Email Marketing', desc: '30 emails de nutrição e venda', color: 'bg-pink-50', iconColor: 'text-pink-600' },
  { href: '/offer', icon: Gift, label: 'Oferta', desc: 'Avatar, benefícios, bônus e garantia', color: 'bg-amber-50', iconColor: 'text-amber-600' },
  { href: '/images', icon: Image, label: 'Imagens', desc: '100 prompts cinematográficos para IA', color: 'bg-cyan-50', iconColor: 'text-cyan-600' },
  { href: '/calendar', icon: Calendar, label: 'Calendário', desc: 'Planejamento de 30 dias', color: 'bg-rose-50', iconColor: 'text-rose-600' },
]

const TYPE_LABELS: Record<string, string> = {
  EBOOK: 'E-book', OFFER: 'Oferta', SALESPAGE: 'Pg. Vendas',
  POST: 'Posts', VIDEO: 'Vídeo', IMAGE: 'Imagens',
  WHATSAPP: 'WhatsApp', EMAIL: 'Email', CALENDAR: 'Calendário',
}

interface Props {
  user: { name?: string; tokensUsed: number; tokensLimit: number; plan: string }
  contentsCount: number
  recentContents: Array<{ id: string; type: string; title: string; createdAt: Date }>
}

export function DashboardClient({ user, contentsCount, recentContents }: Props) {
  const firstName = user.name?.split(' ')[0] || 'usuário'
  const pct = Math.round((user.tokensUsed / user.tokensLimit) * 100)

  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome banner */}
      <div className="relative bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-6 mb-6 overflow-hidden">
        <div className="relative z-10">
          <div className="text-xs font-medium text-violet-200 mb-1">Bem-vindo de volta 👋</div>
          <h2 className="text-xl font-semibold text-white mb-1">{firstName}, o que vamos criar hoje?</h2>
          <p className="text-sm text-violet-200">Sua plataforma de criação de produtos digitais com IA</p>
        </div>
        <Sparkles className="absolute right-6 top-1/2 -translate-y-1/2 w-20 h-20 text-white/10" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Conteúdos gerados', value: contentsCount, icon: <TrendingUp className="w-4 h-4" /> },
          { label: 'Tokens usados', value: `${user.tokensUsed.toLocaleString()}`, icon: <Sparkles className="w-4 h-4" /> },
          { label: 'Plano atual', value: user.plan, icon: <Library className="w-4 h-4" /> },
          { label: 'Limite de tokens', value: `${pct}%`, icon: <TrendingUp className="w-4 h-4" /> },
        ].map(({ label, value, icon }) => (
          <Card key={label} className="p-4">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              {icon}
              <span className="text-xs">{label}</span>
            </div>
            <div className="text-xl font-semibold text-gray-900">{value}</div>
          </Card>
        ))}
      </div>

      {/* Modules grid */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Módulos de criação</h3>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {MODULES.map(({ href, icon: Icon, label, desc, color, iconColor }) => (
          <Link key={href} href={href}>
            <Card className="p-4 hover:border-violet-300 hover:shadow-md transition-all cursor-pointer group">
              <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <div className="text-sm font-medium text-gray-800 group-hover:text-violet-700 transition mb-1">{label}</div>
              <div className="text-xs text-gray-400">{desc}</div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent */}
      {recentContents.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700">Conteúdos recentes</h3>
            <Link href="/library" className="text-xs text-violet-600 hover:underline">Ver todos</Link>
          </div>
          <Card>
            <div className="divide-y divide-gray-100">
              {recentContents.map((c) => (
                <div key={c.id} className="flex items-center gap-3 px-4 py-3">
                  <Badge variant="violet">{TYPE_LABELS[c.type] || c.type}</Badge>
                  <span className="text-sm text-gray-700 flex-1 truncate">{c.title}</span>
                  <span className="text-xs text-gray-400 flex-shrink-0">{formatDate(c.createdAt)}</span>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
