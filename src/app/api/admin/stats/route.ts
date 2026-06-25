import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user || (session.user as any).role !== 'ADMIN') {
    return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
  }

  const [totalUsers, totalContents, activePayments] = await Promise.all([
    prisma.user.count(),
    prisma.content.count(),
    prisma.payment.count({ where: { status: 'PAID' } }),
  ])

  const usersByPlan = await prisma.user.groupBy({
    by: ['plan'],
    _count: { plan: true },
  })

  return NextResponse.json({ totalUsers, totalContents, activePayments, usersByPlan })
}
