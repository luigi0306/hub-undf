# Hub UnDF - Contexto do Projeto

## Visão Geral
O **Hub UnDF** é uma plataforma inovadora de gestão acadêmica participativa e transparência institucional, desenvolvida para a **Universidade do Distrito Federal (UnDF)**. O sistema visa conectar estudantes, professores e gestores em um único ambiente colaborativo, facilitando a comunicação, o acesso a dados institucionais e o suporte acadêmico diário.

## Stack Tecnológico
O projeto é moderno e utiliza tecnologias de ponta para garantir performance, escalabilidade e excelente experiência de usuário:
- **Framework Principal:** Next.js 16 (App Router) e React 19.
- **Estilização:** Tailwind CSS v4 e Lucide React (para ícones).
- **Backend as a Service (BaaS):** Supabase (Autenticação e Banco de Dados), utilizando `@supabase/supabase-js` e `@supabase/ssr`.
- **Inteligência Artificial:** Vercel AI SDK (`ai` e `@ai-sdk/openai`) para integração com modelos LLM.
- **Progressive Web App (PWA):** Suporte offline e instalabilidade configurados com `next-pwa`.
- **Linguagem:** TypeScript.

## Arquitetura de Rotas (Next.js App Router)
A aplicação adota o sistema de roteamento do Next.js via pasta `app/`, estruturado da seguinte forma:

- **Rotas Públicas:**
  - `app/page.tsx`: Landing page do projeto, apresentando os principais pilares do Hub.
  - `app/login/`: Fluxo de autenticação.
- **Rotas Autenticadas `(dashboard)`:**
  - `app/(dashboard)/home/`: Visão geral e painel principal do usuário logado.
  - `app/(dashboard)/assistente/`: Interface de chat com o assistente virtual utilizando IA para responder dúvidas acadêmicas.
  - `app/(dashboard)/calendario/`: Gestão de datas importantes, eventos e prazos acadêmicos.
  - `app/(dashboard)/feed/`: Mural colaborativo para publicações, comunicados da reitoria e iniciativas estudantis.
  - `app/(dashboard)/perfil/`: Gerenciamento de dados e preferências do usuário.

## Pilares e Funcionalidades Core
1. **Participação Coletiva:** Espaço focado em centralizar iniciativas estudantis e comunicados oficiais da reitoria, garantindo voz ativa à comunidade acadêmica.
2. **Feed Colaborativo:** Semelhante a uma rede social interna, o feed permite acompanhar em tempo real projetos, eventos e novidades exclusivas da UnDF.
3. **Transparência Institucional:** Módulo dedicado à exibição de métricas, relatórios e dados acadêmicos de forma clara e acessível, promovendo accountability.
4. **Assistente IA:** Um chatbot inteligente desenhado para orientar os alunos sobre fluxos da universidade, tirar dúvidas sobre processos burocráticos e auxiliar no dia a dia.

## Considerações de Design
A interface adota uma estética moderna, limpa e "premium", focada em micro-interações suaves. Utiliza tipografia *Nunito* e possui cores primárias fortes que remetem ao ambiente educacional e institucional da UnDF, juntamente com o uso de componentes da UI padronizados (presentes na pasta `components/ui`).

## Como Iniciar o Ambiente Local
Para rodar este projeto, as dependências devem ser instaladas e o servidor de desenvolvimento iniciado:
```bash
npm install
npm run dev
```
A aplicação estará disponível em `http://localhost:3000`.
