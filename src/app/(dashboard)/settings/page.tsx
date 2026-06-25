'use client'
import { useState } from 'react'
import { Settings, Key, CreditCard, User, Bell } from 'lucide-react'
import { Button, Card, Input, SectionHeader } from '@/components/ui'
import toast from 'react-hot-toast'
import { useSession } from 'next-auth/react'

const SETTINGS_NAV = [
  { id: 'apis', icon: Key, label: 'APIs de IA' },
  { id: 'account', icon: User, label: 'Conta' },
  { id: 'billing', icon: CreditCard, label: 'Plano & Faturamento' },
  { id: 'notifications', icon: Bell, label: 'Notificações' },
]

export default function SettingsPage() {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState('apis')
  const [toggles, setToggles] = useState({ claude: true, openai: true, gemini: false, elevenlabs: true })

  const toggle = (key: keyof typeof toggles) => setToggles(v => ({ ...v, [key]: !v[key] }))

  return (
    <div className="max-w-4xl mx-auto">
      <SectionHeader title="Configurações" description="Gerencie suas integrações, conta e plano" />
      <div className="grid grid-cols-[180px_1fr] gap-6">
        <nav className="space-y-1">
          {SETTINGS_NAV.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${activeTab === id ? 'bg-violet-50 text-violet-700 font-medium' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </nav>

        <div>
          {activeTab === 'apis' && (
            <Card className="p-5 space-y-0">
              <div className="text-sm font-semibold text-gray-800 mb-4">Integrações de IA</div>
              {[
                { key: 'claude', label: 'Gemini 1.5 Flash (Google)', desc: 'gemini-1.5-flash — IA principal do sistema', envKey: 'GEMINI_API_KEY' },
                { key: 'openai', label: 'GPT-4o (OpenAI)', desc: 'Geração de texto e imagens via DALL-E 3', envKey: 'OPENAI_API_KEY' },
                { key: 'gemini', label: 'Gemini (Google)', desc: 'Gemini 1.5 Pro para análises longas', envKey: 'GEMINI_API_KEY' },
                { key: 'elevenlabs', label: 'ElevenLabs', desc: 'Síntese de voz em português brasileiro', envKey: 'ELEVENLABS_API_KEY' },
              ].map(({ key, label, desc, envKey }) => (
                <div key={key} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-gray-800">{label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{desc}</div>
                    <div className="text-[10px] text-gray-300 mt-0.5 font-mono">{envKey}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${toggles[key as keyof typeof toggles] ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'}`}>
                      {toggles[key as keyof typeof toggles] ? 'Ativo' : 'Inativo'}
                    </span>
                    <button
                      onClick={() => toggle(key as keyof typeof toggles)}
                      className={`w-10 h-6 rounded-full transition-colors relative ${toggles[key as keyof typeof toggles] ? 'bg-violet-600' : 'bg-gray-200'}`}
                    >
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${toggles[key as keyof typeof toggles] ? 'left-5' : 'left-1'}`} />
                    </button>
                  </div>
                </div>
              ))}
              <div className="pt-4">
                <div className="text-xs text-gray-500 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  ⚠️ Configure as chaves de API no arquivo <code className="font-mono">.env.local</code> ou nas variáveis de ambiente da Vercel.
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'account' && (
            <Card className="p-5">
              <div className="text-sm font-semibold text-gray-800 mb-4">Informações da conta</div>
              <div className="space-y-4">
                <Input label="Nome" defaultValue={session?.user?.name || ''} placeholder="Seu nome" />
                <Input label="Email" defaultValue={session?.user?.email || ''} type="email" disabled className="opacity-60" />
                <Button variant="primary" onClick={() => toast.success('Informações salvas!')}>Salvar alterações</Button>
              </div>
            </Card>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-4">
              <Card className="p-5">
                <div className="text-sm font-semibold text-gray-800 mb-1">Plano atual</div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="text-2xl font-bold text-violet-600">STARTER</div>
                  <span className="text-sm text-gray-400">· R$ 0/mês (gratuito)</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">20.000 tokens/mês incluídos</div>
              </Card>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Starter', price: 'Grátis', tokens: '20k', popular: false },
                  { name: 'Pro', price: 'R$97/mês', tokens: '100k', popular: true },
                  { name: 'Business', price: 'R$197/mês', tokens: '500k', popular: false },
                ].map(plan => (
                  <Card key={plan.name} className={`p-4 text-center ${plan.popular ? 'border-violet-400' : ''}`}>
                    {plan.popular && <div className="text-[9px] bg-violet-100 text-violet-700 rounded-full px-2 py-0.5 mb-2 font-semibold">POPULAR</div>}
                    <div className="text-sm font-semibold mb-1">{plan.name}</div>
                    <div className="text-lg font-bold text-gray-900 mb-0.5">{plan.price}</div>
                    <div className="text-[10px] text-gray-400 mb-3">{plan.tokens} tokens</div>
                    <Button variant={plan.popular ? 'primary' : 'default'} size="sm" className="w-full" onClick={() => toast.success('Redirecionando para checkout...')}>
                      {plan.name === 'Starter' ? 'Plano atual' : 'Fazer upgrade'}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <Card className="p-5 space-y-0">
              <div className="text-sm font-semibold text-gray-800 mb-4">Preferências de notificação</div>
              {['Email quando conteúdo for gerado', 'Alertas de limite de tokens', 'Novidades e atualizações da plataforma'].map(item => (
                <div key={item} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-700">{item}</span>
                  <button className="w-10 h-6 rounded-full bg-violet-600 relative">
                    <span className="absolute top-1 left-5 w-4 h-4 bg-white rounded-full shadow" />
                  </button>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
