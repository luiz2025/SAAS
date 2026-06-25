import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function generateWithGemini(prompt: string, maxTokens = 8192): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
    generationConfig: {
      maxOutputTokens: maxTokens,
      temperature: 0.9,
    },
  })

  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text()
}
