# 🚀 CreatorIA — SaaS de Criação de Produtos Digitais com IA (Gemini)

Plataforma SaaS completa usando **Google Gemini 1.5 Flash — 100% gratuito**.

## ⚡ Deploy rápido

### 1. Pegue sua chave Gemini GRÁTIS
1. Acesse **aistudio.google.com/apikey**
2. Clique em **Create API Key**
3. Copie a chave `AIza...`

### 2. Configure o banco (Neon — grátis)
1. Acesse **neon.tech** → crie conta → novo projeto
2. Copie a `Connection string`

### 3. Clone e instale
```bash
npm install
cp .env.example .env.local
# edite .env.local com suas chaves
```

### 4. Inicialize o banco
```bash
npx prisma migrate dev --name init
```

### 5. Rode localmente
```bash
npm run dev
```

---

## 🌐 Deploy na Vercel

1. Suba para GitHub
2. Importe em **vercel.com/new**
3. Adicione as variáveis de ambiente:

| Variável | Valor |
|---|---|
| `DATABASE_URL` | string do Neon |
| `NEXTAUTH_SECRET` | texto aleatório longo |
| `NEXTAUTH_URL` | `https://seu-projeto.vercel.app` |
| `GEMINI_API_KEY` | chave do aistudio.google.com |
| `GOOGLE_CLIENT_ID` | do Google Console (opcional) |
| `GOOGLE_CLIENT_SECRET` | do Google Console (opcional) |

4. Clique em **Deploy** ✅

---

## 📦 Módulos
- 📖 E-book completo (título, 10 capítulos, PDF)
- 🎁 Oferta irresistível
- 🌐 Página de Vendas
- 📱 30 Posts para Instagram, TikTok, Facebook
- 🎬 Roteiro de vídeo em 5 cenas
- 🖼️ 100 prompts de imagem
- 💬 Mensagens WhatsApp
- ✉️ Email Marketing
- 📅 Calendário de 30 dias
- 📚 Biblioteca de conteúdos
- 🛡️ Painel Admin
