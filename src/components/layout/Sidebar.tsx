'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sparkles, LayoutDashboard, Folder, BookOpen, Gift, Layout,
  Instagram, Video, Image, MessageSquare, Mail, Calendar,
  Library, Shield, Settings, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { section: 'Principal', items: [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/projects', icon: Folder, label: 'Projetos' },
    { href: '/library', icon: Library, label: 'Biblioteca' },
  ]},
  { section: 'Geradores', items: [
    { href: '/ebook', icon: BookOpen, label: 'E-book', badge: 'IA' },
    { href: '/offer', icon: Gift, label: 'Oferta' },
    { href: '/salespage', icon: Layout, label: 'Página de Vendas' },
    { href: '/posts', icon: Instagram, label: 'Posts Social' },
    { href: '/video', icon: Video, label: 'Vídeos', badge: 'IA' },
    { href: '/images', icon: Image, label: 'Imagens' },
  ]},
  { section: 'Marketing', items: [
    { href: '/whatsapp', icon: MessageSquare, label: 'WhatsApp' },
    { href: '/email', icon: Mail, label: 'Email Marketing' },
    { href: '/calendar', icon: Calendar, label: 'Calendário' },
  ]},
  { section: 'Sistema', items: [
    { href: '/admin', icon: Shield, label: 'Admin' },
    { href: '/settings', icon: Settings, label: 'Configurações' },
  ]},
]

interface SidebarProps {
  user: { name?: string; email?: string; image?: string; plan?: string; tokensUsed?: number; tokensLimit?: number }
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname()
  const used = user.tokensUsed ?? 0
  const limit = user.tokensLimit ?? 20000
  const pct = Math.min(100, Math.round((used / limit) * 100))
  const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'

  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col h-screen flex-shrink-0">
      <div className="px-4 py-4 border-b border-gray-100">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-900">CreatorIA</span>
            <span className="ml-1.5 text-[9px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded-full font-medium">BETA</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto sidebar-scrollbar py-2">
        {navItems.map(({ section, items }) => (
          <div key={section} className="mb-1">
            <div className="px-3 py-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{section}</div>
            {items.map(({ href, icon: Icon, label, badge }) => {
              const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 mx-1.5 rounded-lg text-sm transition-all',
                    active
                      ? 'bg-violet-50 text-violet-700 font-medium'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 truncate">{label}</span>
                  {badge && (
                    <span className="text-[9px] bg-violet-600 text-white px-1.5 py-0.5 rounded-full font-medium">{badge}</span>
                  )}
                  {active && <ChevronRight className="w-3 h-3 opacity-40" />}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 text-xs font-semibold flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-gray-800 truncate">{user.name || 'Usuário'}</div>
            <div className="text-[10px] text-gray-400 truncate">{user.plan || 'STARTER'}</div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] text-gray-400 mb-1">
            <span>Tokens</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all', pct > 80 ? 'bg-red-500' : 'bg-violet-500')}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-[10px] text-gray-400 mt-1">{used.toLocaleString()} / {limit.toLocaleString()}</div>
        </div>
      </div>
    </aside>
  )
}
