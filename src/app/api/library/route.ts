import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')
  const userId = (session.user as any).id

  const contents = await prisma.content.findMany({
    where: { userId, ...(type && type !== 'all' ? { type: type as any } : {}) },
    orderBy: { createdAt: 'desc' },
    take: 50,
  })

  return NextResponse.json({ contents })
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

  const { id } = await req.json()
  const userId = (session.user as any).id
  await prisma.content.deleteMany({ where: { id, userId } })
  return NextResponse.json({ ok: true })
}
