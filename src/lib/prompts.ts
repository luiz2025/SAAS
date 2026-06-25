export const ebookPrompt = (tema: string, publico: string, tom: string, capitulos: number) => `
Você é um especialista em marketing digital e copywriting. Crie um e-book profissional completo sobre: "${tema}"

Público-alvo: ${publico}
Tom de voz: ${tom}
Número de capítulos: ${capitulos}

Retorne APENAS um JSON válido neste formato exato:
{
  "titulo": "Título forte e persuasivo",
  "subtitulo": "Subtítulo complementar",
  "introducao": "Texto da introdução (3-4 parágrafos)",
  "capitulos": [
    {
      "numero": 1,
      "titulo": "Título do capítulo",
      "conteudo": "Conteúdo completo do capítulo (400-600 palavras)"
    }
  ],
  "conclusao": "Texto da conclusão (2-3 parágrafos)",
  "cta": "Chamada para ação final"
}
`

export const offerPrompt = (tema: string, preco: string, bonus: number, garantia: string) => `
Você é um especialista em copywriting e ofertas digitais. Crie uma oferta irresistível para: "${tema}"

Preço: ${preco}
Número de bônus: ${bonus}
Garantia: ${garantia} dias

Retorne APENAS um JSON válido:
{
  "nomeProduto": "Nome comercial do produto",
  "promessa": "Promessa principal em 1 frase impactante",
  "beneficios": ["benefício 1", "benefício 2", "benefício 3", "benefício 4", "benefício 5"],
  "avatar": {
    "descricao": "Descrição do avatar ideal",
    "dores": ["dor 1", "dor 2", "dor 3"],
    "desejos": ["desejo 1", "desejo 2", "desejo 3"]
  },
  "bonus": [
    {"nome": "Nome do bônus", "descricao": "Descrição", "valor": "R$ XX"}
  ],
  "garantia": "Texto da garantia",
  "urgencia": "Texto de urgência/escassez"
}
`

export const salespagePrompt = (produto: string, promessa: string) => `
Você é um especialista em copywriting de páginas de vendas. Crie uma página de vendas completa para: "${produto}"

Promessa: ${promessa}

Retorne APENAS um JSON válido:
{
  "headline": "Headline principal impactante",
  "subheadline": "Subheadline complementar",
  "problema": "Descrição do problema que o produto resolve (2 parágrafos)",
  "solucao": "Como o produto resolve o problema (2 parágrafos)",
  "beneficios": ["benefício 1", "benefício 2", "benefício 3", "benefício 4", "benefício 5", "benefício 6"],
  "depoimentos": [
    {"nome": "Nome Sobrenome", "texto": "Depoimento (identificado como exemplo ilustrativo)", "resultado": "Resultado obtido"}
  ],
  "faq": [
    {"pergunta": "Pergunta frequente?", "resposta": "Resposta completa"}
  ],
  "cta": "Texto do botão de compra",
  "garantia": "Texto da garantia",
  "preco": {"de": "R$ 297", "por": "R$ 97"}
}
`

export const postsPrompt = (tema: string, plataforma: string, quantidade: number) => `
Você é um especialista em marketing digital e criação de conteúdo viral. 
Crie ${quantidade} posts para ${plataforma} sobre: "${tema}"

Retorne APENAS um JSON válido:
{
  "posts": [
    {
      "numero": 1,
      "gancho": "Gancho chamativo de até 2 linhas",
      "legenda": "Legenda completa (3-5 linhas)",
      "cta": "Chamada para ação",
      "hashtags": ["hashtag1", "hashtag2", "hashtag3"]
    }
  ]
}
`

export const videoPrompt = (tema: string, duracao: string) => `
Você é um especialista em criação de vídeos virais para redes sociais. 
Crie um roteiro de vídeo de ${duracao} sobre: "${tema}"

Retorne APENAS um JSON válido:
{
  "titulo": "Título viral do vídeo",
  "descricao": "Descrição para YouTube/TikTok",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3"],
  "musica": "Sugestão de tipo de música",
  "cenas": [
    {
      "numero": 1,
      "nome": "Nome da cena",
      "narracao": "Texto completo da narração",
      "textoTela": "TEXTO QUE APARECE NA TELA",
      "promptCinematografico": "Descrição ultra-realista da cena para IA de vídeo",
      "movimentoCamera": "Tipo de movimento de câmera",
      "iluminacao": "Tipo de iluminação",
      "emocao": "Emoção que a cena deve transmitir"
    }
  ]
}
O roteiro deve ter exatamente 5 cenas: Gancho, Problema, Solução, Benefícios, CTA.
`

export const whatsappPrompt = (tema: string, tipo: string, quantidade: number) => `
Você é especialista em marketing digital e copywriting para WhatsApp.
Crie ${quantidade} mensagens de ${tipo} para o produto/nicho: "${tema}"

Retorne APENAS um JSON válido:
{
  "mensagens": [
    {
      "numero": 1,
      "tipo": "${tipo}",
      "mensagem": "Texto completo da mensagem (use emojis naturalmente, linguagem próxima e direta)"
    }
  ]
}
`

export const emailPrompt = (produto: string, tipo: string, quantidade: number) => `
Você é especialista em email marketing e copywriting.
Crie ${quantidade} emails de ${tipo} para o produto: "${produto}"

Retorne APENAS um JSON válido:
{
  "emails": [
    {
      "numero": 1,
      "tipo": "${tipo}",
      "assunto": "Assunto do email (máx 60 chars)",
      "preheader": "Texto de previsualização",
      "corpo": "Corpo completo do email em HTML básico (use <p>, <strong>, <br>)"
    }
  ]
}
`

export const calendarPrompt = (nicho: string, mes: string) => `
Você é especialista em planejamento de conteúdo digital.
Crie um calendário de conteúdo de 30 dias para o nicho: "${nicho}" referente ao mês: ${mes}

Retorne APENAS um JSON válido:
{
  "dias": [
    {
      "dia": 1,
      "conteudos": [
        {
          "tipo": "POST|VIDEO|EMAIL|WHATSAPP",
          "plataforma": "Instagram|TikTok|Facebook|Email|WhatsApp",
          "tema": "Tema específico do conteúdo",
          "formato": "Formato sugerido"
        }
      ]
    }
  ]
}
`

export const imagePromptsPrompt = (tema: string, estilo: string, quantidade: number) => `
Você é especialista em criação de prompts para IAs de imagem (DALL-E, Midjourney, Stable Diffusion).
Crie ${quantidade} prompts de imagens em inglês para o tema: "${tema}" no estilo: "${estilo}"

Retorne APENAS um JSON válido:
{
  "prompts": [
    {
      "numero": 1,
      "prompt": "Detailed cinematic prompt in English for AI image generation",
      "uso": "Onde usar essa imagem (ex: capa do e-book, post Instagram)"
    }
  ]
}
`
