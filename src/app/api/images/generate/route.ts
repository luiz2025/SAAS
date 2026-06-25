import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateWithGemini } from '@/lib/gemini'
import { imagePromptsPrompt } from '@/lib/prompts'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

  const { tema, estilo, quantidade, projectId } = await req.json()
  if (!tema) return NextResponse.json({ error: 'Tema obrigatório' }, { status: 400 })

  const prompt = imagePromptsPrompt(tema, estilo || 'realista', quantidade || 20)
  const raw = await generateWithGemini(prompt, 4000)
  const jsonMatch = raw.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return NextResponse.json({ error: 'Erro ao gerar' }, { status: 500 })
  const data = JSON.parse(jsonMatch[0])

  const userId = (session.user as any).id
  const content = await prisma.content.create({
    data: { type: 'IMAGE', title: `Prompts de imagem: ${tema}`, body: data, userId, projectId: projectId || null },
  })
  await prisma.user.update({ where: { id: userId }, data: { tokensUsed: { increment: 1000 } } })
  return NextResponse.json({ content, data })
}
