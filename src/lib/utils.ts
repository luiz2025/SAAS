import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat('pt-BR').format(n)
}

export function planLimits(plan: string) {
  const limits: Record<string, number> = {
    STARTER: 20000,
    PRO: 100000,
    BUSINESS: 500000,
  }
  return limits[plan] ?? 20000
}
