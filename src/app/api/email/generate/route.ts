import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateWithGemini } from '@/lib/gemini'
import { emailPrompt } from '@/lib/prompts'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

  const { produto, tipo, quantidade, projectId } = await req.json()
  if (!produto) return NextResponse.json({ error: 'Produto obrigatório' }, { status: 400 })

  const prompt = emailPrompt(produto, tipo || 'nutrição', quantidade || 10)
  const raw = await generateWithGemini(prompt, 5000)
  const jsonMatch = raw.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return NextResponse.json({ error: 'Erro ao gerar' }, { status: 500 })
  const data = JSON.parse(jsonMatch[0])

  const userId = (session.user as any).id
  const content = await prisma.content.create({
    data: { type: 'EMAIL', title: `Emails ${tipo}: ${produto}`, body: data, userId, projectId: projectId || null },
  })
  await prisma.user.update({ where: { id: userId }, data: { tokensUsed: { increment: 1500 } } })
  return NextResponse.json({ content, data })
}
