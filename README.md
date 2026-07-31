<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vercel_AI_SDK-000000?style=for-the-badge&logo=vercel" alt="Vercel AI SDK" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase" />
  
  <h1>Hub UnDF</h1>
  <p>O ecossistema acadêmico inteligente e centralizado da Universidade do Distrito Federal.</p>
</div>

---

## 📌 Visão Geral: O Problema e a Solução

No ambiente universitário atual, a comunicação e o engajamento sofrem com a dispersão de informações. Editais, grupos de estudo, avisos da reitoria e projetos de extensão ficam espalhados em dezenas de sites corporativos, painéis físicos e grupos paralelos de WhatsApp.

O **Hub UnDF** nasce para resolver isso através de uma **Arquitetura Feed-First**. Inspirado nas redes sociais em que os alunos já passam a maior parte do seu tempo, o Hub inverte o fluxo passivo (o aluno caçando a informação) para um fluxo ativo: a informação encontra o aluno em um feed dinâmico, moderno e centralizado. 

## 🚀 Principais Funcionalidades (MVP)

- 📱 **Feed Dinâmico (Feed-First):** O coração da aplicação. Uma linha do tempo interativa reunindo comunicados da gestão, novas iniciativas de alunos, vagas de projetos (PIBIC/Extensão) e eventos institucionais em um só lugar.
- 🧑‍🎓 **Perfis Acadêmicos (Portfólio Vivo):** Muito além de um simples cadastro. O perfil funciona como um portfólio acadêmico validado, exibindo curso, período e os projetos/grupos nos quais o estudante está ativamente engajado.
- 🏛️ **Aba Instituição:** Um diretório organizado e sempre à mão com os links críticos da universidade (SEI, Portal do Aluno, Calendário Acadêmico, etc).

## 🧠 Destaque Técnico: Inteligência Artificial (Jorge)

O diferencial inovador do Hub UnDF é o **Jorge**, um assistente de IA perfeitamente integrado à experiência acadêmica, desenvolvido utilizando o poderoso combo do **Vercel AI SDK** com a velocidade e raciocínio do modelo **Gemini 3 Flash**.

### 1. Injeção de Contexto Invisível
A IA não é apenas um chatbot genérico, ela "enxerga" o que você está vendo. Se o aluno clica em "Tirar dúvida" diretamente em uma postagem sobre o PIBIC no Feed, o frontend injeta esse contexto silenciosamente no prompt. O Jorge já inicia a conversa sabendo exatamente sobre qual assunto o aluno quer falar, dispensando a necessidade de explicações longas.

### 2. Generative UI (Tool Calling)
O Jorge vai além de gerar texto. Utilizando as ferramentas (Tools) do Vercel AI SDK, ele consegue reconhecer intenções estruturadas. Por exemplo, se o aluno disser *"Preciso do meu comprovante de matrícula"*, o Jorge compreende a intenção, chama uma ferramenta no backend e **renderiza um Componente React interativo** diretamente no chat (com botão de download de PDF, por exemplo), gerando uma experiência fluida de "Ação Direta".

### 3. RAG Institucional (Retrieval-Augmented Generation)
A inteligência do Jorge é ancorada na realidade da UnDF. Através de RAG, o assistente consulta uma base de conhecimento alimentada por editais, portarias, eguia do calouro e calendários acadêmicos. Ele não alucina datas; ele embasa suas respostas na documentação oficial da universidade, citando resoluções (ex: Resolução PRA-2026).

---

## 💻 Como Executar o Projeto Localmente

Siga o passo a passo abaixo para rodar o MVP na sua máquina:

### 1. Clonar o Repositório e Instalar Dependências
```bash
git clone https://github.com/sua-org/hub-undf.git
cd hub-undf
npm install
```

### 2. Configurar Variáveis de Ambiente
O projeto precisa de algumas chaves para funcionar (Banco de dados e Inteligência Artificial). 
Copie o arquivo de template e configure suas próprias chaves:
```bash
cp .env.example .env.local
```
Abra o arquivo `.env.local` gerado e preencha com as suas chaves.

### 3. Como Obter a Chave do Gemini (Gratuita)
Para a IA funcionar, você precisa de uma chave do Google Gemini:
1. Acesse o [Google AI Studio](https://aistudio.google.com/).
2. Faça login com sua conta Google.
3. No menu lateral esquerdo, clique em **"Get API Key"**.
4. Clique em **"Create API Key"** e gere uma chave.
5. Copie a chave gerada e cole na variável `GOOGLE_GENERATIVE_AI_API_KEY` do seu arquivo `.env.local`.

### 4. Iniciar o Servidor de Desenvolvimento
Com as dependências instaladas e o `.env.local` configurado, basta rodar:
```bash
npm run dev
```
Pronto! A aplicação estará rodando em `http://localhost:3000`. Acesse e navegue pelo Hub UnDF!
