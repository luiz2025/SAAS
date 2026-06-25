'use client'
import { useEffect, useState } from 'react'
import { Shield, Users, TrendingUp, Zap, DollarSign } from 'lucide-react'
import { Card, Badge, SectionHeader } from '@/components/ui'
import { formatDate } from '@/lib/utils'

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [tab, setTab] = useState('users')

  useEffect(() => {
    fetch('/api/admin/stats').then(r => r.json()).then(setStats)
    fetch('/api/admin/users').then(r => r.json()).then(d => setUsers(d.users || []))
  }, [])

  const PLAN_BADGE: Record<string, any> = { STARTER: 'default', PRO: 'violet', BUSINESS: 'success' }

  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader title="Painel Administrativo" description="Métricas, usuários, planos e faturamento" />

      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total de usuários', value: stats.totalUsers, icon: <Users className="w-4 h-4" /> },
            { label: 'Conteúdos gerados', value: stats.totalContents, icon: <Zap className="w-4 h-4" /> },
            { label: 'Pagamentos ativos', value: stats.activePayments, icon: <DollarSign className="w-4 h-4" /> },
            { label: 'Status sistema', value: 'Online', icon: <TrendingUp className="w-4 h-4" /> },
          ].map(({ label, value, icon }) => (
            <Card key={label} className="p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-1 text-xs">{icon}{label}</div>
              <div className="text-2xl font-semibold text-gray-900">{value}</div>
            </Card>
          ))}
        </div>
      )}

      <div className="flex gap-2 mb-4">
        {['users', 'plans'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-xs font-medium transition ${tab === t ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>
            {t === 'users' ? 'Usuários' : 'Planos'}
          </button>
        ))}
      </div>

      {tab === 'users' && (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Usuário</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Plano</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Tokens usados</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Função</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Criado em</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">{u.name || '—'}</div>
                      <div className="text-xs text-gray-400">{u.email}</div>
                    </td>
                    <td className="px-4 py-3"><Badge variant={PLAN_BADGE[u.plan] || 'default'}>{u.plan}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="text-xs text-gray-600">{u.tokensUsed.toLocaleString()} / {u.tokensLimit.toLocaleString()}</div>
                      <div className="h-1 bg-gray-100 rounded-full mt-1 w-24">
                        <div className="h-1 bg-violet-500 rounded-full" style={{ width: `${Math.min(100, (u.tokensUsed/u.tokensLimit)*100)}%` }} />
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge variant={u.role === 'ADMIN' ? 'danger' : 'default'}>{u.role}</Badge></td>
                    <td className="px-4 py-3 text-xs text-gray-400">{formatDate(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'plans' && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { name: 'Starter', price: 'R$ 47/mês', tokens: '20.000', features: ['5 e-books/mês', '30 posts/mês', 'WhatsApp básico', 'Biblioteca'] },
            { name: 'Pro', price: 'R$ 97/mês', tokens: '100.000', features: ['E-books ilimitados', 'Posts ilimitados', 'Gerador de vídeo', 'Calendário 30 dias', 'Email marketing'], popular: true },
            { name: 'Business', price: 'R$ 197/mês', tokens: '500.000', features: ['Tudo do Pro', 'Multi-usuários', 'Projetos ilimitados', 'API própria', 'Suporte prioritário'] },
          ].map(plan => (
            <Card key={plan.name} className={`p-5 ${plan.popular ? 'border-violet-400 border-2' : ''}`}>
              {plan.popular && <div className="text-[10px] bg-violet-100 text-violet-700 rounded-full px-2 py-0.5 inline-block mb-2 font-semibold">MAIS POPULAR</div>}
              <div className="text-base font-semibold text-gray-800 mb-1">{plan.name}</div>
              <div className="text-2xl font-bold text-gray-900 mb-0.5">{plan.price}</div>
              <div className="text-xs text-gray-400 mb-4">{plan.tokens} tokens/mês</div>
              <ul className="space-y-2">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="text-emerald-500">✓</span> {f}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
