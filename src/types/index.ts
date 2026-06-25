export type Plan = 'STARTER' | 'PRO' | 'BUSINESS'
export type Role = 'USER' | 'ADMIN'
export type ContentType = 'EBOOK' | 'OFFER' | 'SALESPAGE' | 'POST' | 'VIDEO' | 'IMAGE' | 'WHATSAPP' | 'EMAIL' | 'CALENDAR' | 'SCRIPT'

export interface User {
  id: string
  name?: string | null
  email: string
  image?: string | null
  plan: Plan
  role: Role
  tokensUsed: number
  tokensLimit: number
  createdAt: Date
}

export interface Content {
  id: string
  type: ContentType
  title: string
  body: any
  metadata?: any
  userId: string
  projectId?: string | null
  createdAt: Date
}

export interface Project {
  id: string
  name: string
  description?: string | null
  niche?: string | null
  userId: string
  createdAt: Date
  _count?: { contents: number }
}

export interface EbookData {
  titulo: string
  subtitulo: string
  introducao: string
  capitulos: Array<{ numero: number; titulo: string; conteudo: string }>
  conclusao: string
  cta: string
}

export interface OfferData {
  nomeProduto: string
  promessa: string
  beneficios: string[]
  avatar: { descricao: string; dores: string[]; desejos: string[] }
  bonus: Array<{ nome: string; descricao: string; valor: string }>
  garantia: string
  urgencia: string
}

export interface SalespageData {
  headline: string
  subheadline: string
  problema: string
  solucao: string
  beneficios: string[]
  depoimentos: Array<{ nome: string; texto: string; resultado: string }>
  faq: Array<{ pergunta: string; resposta: string }>
  cta: string
  garantia: string
  preco: { de: string; por: string }
}

export interface VideoScene {
  numero: number
  nome: string
  narracao: string
  textoTela: string
  promptCinematografico: string
  movimentoCamera: string
  iluminacao: string
  emocao: string
}

export interface VideoData {
  titulo: string
  descricao: string
  hashtags: string[]
  musica: string
  cenas: VideoScene[]
}

export interface CalendarDay {
  dia: number
  conteudos: Array<{
    tipo: string
    plataforma: string
    tema: string
    formato: string
  }>
}
