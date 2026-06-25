import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { DashboardClient } from './DashboardClient'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const userId = (session!.user as any).id

  const [user, contentsCount, recentContents] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.content.count({ where: { userId } }),
    prisma.content.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 5 }),
  ])

  return <DashboardClient user={user as any} contentsCount={contentsCount} recentContents={recentContents as any} />
}
