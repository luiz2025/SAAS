import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateWithGemini } from '@/lib/gemini'
import { offerPrompt } from '@/lib/prompts'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

  const { tema, preco, bonus, garantia, projectId } = await req.json()
  if (!tema) return NextResponse.json({ error: 'Tema obrigatório' }, { status: 400 })

  const prompt = offerPrompt(tema, preco || 'R$ 97', bonus || 3, garantia || '30')
  const raw = await generateWithGemini(prompt, 3000)
  const jsonMatch = raw.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return NextResponse.json({ error: 'Erro ao gerar' }, { status: 500 })
  const data = JSON.parse(jsonMatch[0])

  const userId = (session.user as any).id
  const content = await prisma.content.create({
    data: { type: 'OFFER', title: data.nomeProduto, body: data, userId, projectId: projectId || null },
  })
  await prisma.user.update({ where: { id: userId }, data: { tokensUsed: { increment: 800 } } })
  return NextResponse.json({ content, data })
}
