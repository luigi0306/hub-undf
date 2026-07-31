<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/IA-Gemini-8E75B2?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Google Gemini" />

  <h1>Hub UnDF</h1>
  <p><strong>A informação acadêmica encontra o estudante.</strong></p>
  <p>Um hub mobile-first que reúne comunidade, oportunidades, documentos institucionais e orientação acadêmica com IA.</p>
</div>

---

## Sobre o projeto

O **Hub UnDF** é um MVP de hackathon criado para demonstrar como a experiência universitária pode deixar de ser fragmentada. Hoje, editais, prazos, projetos, grupos de estudo e orientações acadêmicas ficam distribuídos entre portais, documentos, murais e grupos de mensagem. Isso aumenta o esforço para encontrar informações e faz oportunidades importantes passarem despercebidas.

Nossa proposta é uma experiência **feed-first**: em vez de o estudante procurar a informação em vários canais, o Hub organiza o que importa em uma linha do tempo familiar, conecta cada conteúdo a ações e permite conversar com o **Jorge**, assistente acadêmico contextual da plataforma.

> **Posicionamento do MVP:** este repositório é uma prova de conceito navegável e orientada à demonstração. O objetivo do hackathon é validar a experiência e comunicar o impacto potencial — não entregar, neste momento, um sistema acadêmico completo ou pronto para produção.

## A tese de impacto

O Hub UnDF combina três ideias em uma única jornada:

1. **Centralizar:** reunir comunicados oficiais, iniciativas estudantis, oportunidades e documentos.
2. **Contextualizar:** transformar conteúdo institucional em respostas claras e acionáveis por meio do Jorge.
3. **Conectar:** aproximar estudantes, projetos e pessoas sem depender de canais paralelos.

O impacto esperado é reduzir a perda de prazos e oportunidades, diminuir a fricção burocrática e aumentar a participação da comunidade acadêmica.

## Jornada principal da demonstração

O melhor roteiro para apresentar o produto é:

1. Entrar pela landing page e acessar a plataforma pelo login demonstrativo.
2. Explorar o feed e seus filtros por comunicados, eventos, PIBIC, iniciativas e grupos de estudo.
3. Abrir uma publicação e selecionar **Perguntar ao Jorge** para mostrar a passagem automática de contexto.
4. Perguntar sobre um prazo ou regulamento e receber uma resposta apoiada pela base RAG do MVP.
5. Solicitar um comprovante de matrícula para demonstrar **Generative UI**: o assistente chama uma ferramenta e renderiza um cartão de documento dentro da conversa.
6. Visitar **Instituição**, filtrar documentos e levar um edital diretamente para o Jorge.
7. Mostrar pesquisa, perfis acadêmicos e compartilhamento de publicações por mensagem como visão do ecossistema conectado.

Essa sequência evidencia o diferencial do produto sem depender das integrações que ficaram deliberadamente fora do escopo do hackathon.

## Módulos do app

| Módulo | O que demonstra | Estado atual do MVP |
| --- | --- | --- |
| **Landing page** | Problema, proposta de valor e entrada na experiência | Navegável e responsiva |
| **Login** | Entrada com identidade institucional | Apenas visual; qualquer preenchimento leva ao app e não há autenticação real |
| **Feed colaborativo** | Comunicados, eventos, PIBIC, iniciativas e grupos em uma linha do tempo centralizada | Dados mockados, filtros locais, curtidas locais, compartilhamento e publicação demonstrativa |
| **Jorge — assistente IA** | Respostas acadêmicas contextuais, streaming, RAG e ações por tool calling | Integração real com Gemini; conhecimento e documentos são fictícios e o índice é mantido em memória |
| **Instituição** | Diretório de editais, resoluções e formulários integrado ao assistente | Filtros e contexto para o Jorge funcionam; links de PDF são placeholders |
| **Pesquisa** | Descoberta unificada de pessoas, projetos e publicações | Busca local sobre coleções mockadas; inscrições não são persistidas |
| **Perfis acadêmicos** | Identidade, curso e portfólio vivo de projetos e grupos | Perfis mockados; edição é somente visual e não persiste |
| **Mensagens** | Conexão entre pessoas e compartilhamento de conteúdo do feed | Contatos e conversa simulados; `sessionStorage` transporta o post e o envio de novas mensagens está desabilitado |
| **Calendário** | Datas, prazos, avaliações e eventos acadêmicos | Tela estática em `/calendario`, ainda fora da navegação principal |
| **Shell do dashboard** | Experiência mobile-first com cabeçalho, navegação inferior e caixa de mensagens | Implementado para os fluxos demonstrativos |

### 1. Feed colaborativo

O feed é o centro do produto e materializa a arquitetura feed-first. Ele oferece:

- categorias de conteúdo com identidade visual própria;
- filtros rápidos no cliente;
- curtidas demonstrativas;
- CTA de oportunidade, evento ou grupo;
- encaminhamento da publicação para mensagens;
- envio do texto da publicação como contexto para o Jorge;
- fluxo demonstrativo de criação de grupo de estudo, respeitando a ideia de governança por perfil.

Os posts iniciais e contatos estão em `lib/feed-data.ts`. Publicações criadas durante a navegação vivem apenas no estado React e desaparecem ao recarregar a página.

### 2. Jorge: IA contextual e Generative UI

O Jorge é o principal diferencial técnico do MVP. A experiência reúne:

- respostas em streaming pela rota `POST /api/chat`;
- modelo `gemini-3-flash-preview` via Vercel AI SDK;
- recuperação semântica de contexto com LangChain, embeddings Gemini e `MemoryVectorStore`;
- busca dos três trechos mais relevantes antes de gerar a resposta;
- injeção opcional do contexto vindo de uma publicação ou documento;
- tool calling para documentos demonstrativos;
- renderização do resultado da ferramenta como componente React (`PdfCard`).

Há também a rota `POST /api/mascot`, uma alternativa simples que recebe `{ "question": "..." }` e devolve `{ "answer": "..." }` sem streaming.

O RAG usa fatos e documentos fictícios de `lib/rag/index.ts` e `lib/instituicao-data.ts`. Eles servem exclusivamente à demonstração e **não devem ser apresentados como fonte oficial da UnDF**.

### 3. Instituição

O módulo organiza documentos por **editais**, **resoluções** e **formulários**. Cada item possui título, número, data, resumo e conteúdo expandido usado pelo RAG. A ação **Perguntar ao Jorge** abre o assistente com o documento já contextualizado.

Neste MVP, os botões de visualizar e baixar apontam para `#`; nenhum PDF oficial é armazenado ou emitido.

### 4. Pesquisa e descoberta

A busca cruza, no navegador, três coleções mockadas:

- pessoas, com acesso ao perfil público;
- projetos, com indicação de vagas;
- publicações relacionadas.

Ela demonstra a visão de descoberta unificada, mas ainda não consulta banco de dados nem executa inscrições reais.

### 5. Perfis acadêmicos

O perfil funciona como um portfólio vivo: dados pessoais, curso, período, projetos PIBIC, extensão e grupos de estudo. Existem rotas para o próprio perfil e para um perfil público.

A edição alterna os campos na interface, porém o botão de salvar apenas encerra o modo de edição. Logout, dados institucionais e vínculos ainda não estão ligados a autenticação ou persistência.

### 6. Mensagens e compartilhamento

O dashboard apresenta uma caixa de contatos mockados. Uma publicação do feed pode ser compartilhada com um contato e reaparece dentro da conversa. Esse fluxo usa `sessionStorage` para manter a ilusão de continuidade durante a demo.

O campo de envio está intencionalmente desabilitado: o módulo comunica a visão de conexão entre conteúdo e comunidade, sem implementar um sistema de chat em tempo real.

### 7. Calendário acadêmico

A rota `/calendario` exibe eventos agrupados por mês, com tipo, horário e local. Ela é uma tela demonstrativa, não sincronizada com os documentos institucionais, e ainda não aparece na barra inferior.

## Fluxos integrados

```text
Publicação do feed ── contexto ──┐
                                 ├──> Jorge ── RAG em memória ──> Gemini ──> resposta em streaming
Documento institucional ─────────┘                         │
                                                          └── tool calling ──> cartão de documento mockado

Publicação do feed ── compartilhar ──> contato mockado ── sessionStorage ──> conversa demonstrativa
```

## Rotas

| Rota | Finalidade |
| --- | --- |
| `/` | Landing page pública |
| `/login` | Login demonstrativo |
| `/home` | Redireciona no servidor para `/feed` |
| `/feed` | Feed principal |
| `/pesquisar` | Busca unificada |
| `/assistente` | Chat do Jorge; aceita contexto por query string |
| `/instituicao` | Documentos institucionais |
| `/perfil` | Perfil do usuário demonstrativo |
| `/perfil/[id]` | Perfil público demonstrativo |
| `/mensagens/[id]` | Conversa demonstrativa com um contato |
| `/calendario` | Calendário estático, sem item na navegação atual |
| `/api/chat` | Chat com streaming, RAG e tools |
| `/api/mascot` | Consulta simples ao RAG, sem streaming |

As páginas dentro do grupo `(dashboard)` compartilham layout, mas **não são protegidas por autenticação**.

## Arquitetura e stack

- **Next.js 16.2.12** com App Router e Route Handlers;
- **React 19.2.4** e TypeScript;
- **Tailwind CSS 4** para estilos e design tokens globais;
- **Lucide React** para ícones;
- **Vercel AI SDK 7** com `@ai-sdk/google` para streaming e tool calling;
- **LangChain** com embeddings Gemini e vector store em memória para o RAG;
- **Supabase** instalado como dependência, mas ainda não conectado à aplicação;
- manifesto web em `public/manifest.json`, sem configuração ativa de service worker no `next.config.ts`.

> Supabase, persistência, autenticação real e PWA offline pertencem à evolução pós-hackathon. A presença de pacotes no `package.json` não significa que essas capacidades já estejam implementadas.

## Estrutura do repositório

```text
app/
├── (dashboard)/           # Rotas que compartilham o shell mobile-first
│   ├── assistente/        # Interface do Jorge e consumo do stream
│   ├── calendario/        # Agenda acadêmica mockada
│   ├── feed/              # Entrada principal após o login
│   ├── instituicao/       # Catálogo de documentos
│   ├── mensagens/[id]/    # Conversa demonstrativa
│   ├── perfil/            # Perfil próprio e perfil público
│   └── pesquisar/         # Busca local agregada
├── api/
│   ├── chat/              # Streaming, RAG e tool calling
│   └── mascot/            # Endpoint simples de pergunta e resposta
├── login/                 # Login visual
├── globals.css            # Tema, tokens e estilos globais
├── layout.tsx             # Layout raiz e metadados
└── page.tsx               # Landing page

components/
├── feed/                  # Feed, cards, publicação e compartilhamento
├── jorge/                 # UI generativa de documentos
├── profile/               # Visualização e edição visual de perfil
└── ui/                    # Componentes básicos reutilizáveis

lib/
├── rag/                   # Recuperação semântica e documentação própria
├── feed-data.ts           # Posts e contatos mockados
├── instituicao-data.ts    # Documentos mockados consumidos pela UI e pelo RAG
└── utils.ts               # Utilitário de composição de classes
```

Para detalhes internos do RAG, consulte `lib/rag/README.md`.

## Como executar localmente

### Pré-requisitos

- Node.js compatível com o Next.js 16;
- npm;
- chave de API do Google Gemini para usar o Jorge.

### Instalação

```bash
npm install
```

Crie manualmente um arquivo `.env.local` na raiz. O projeto ainda não possui `.env.example`.

```dotenv
GOOGLE_API_KEY=sua_chave_google_aqui
```

Depois, inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000`. A maior parte da interface pode ser explorada sem a chave; as respostas do Jorge dependem dela.

### Scripts disponíveis

```bash
npm run dev      # servidor de desenvolvimento
npm run lint     # análise estática com ESLint
npm run build    # build de produção
npm run start    # executa o build produzido
```

Não há suíte de testes automatizados configurada no momento.

## Limites conscientes do MVP

Estas limitações são deliberadas ou conhecidas e devem permanecer explícitas durante a apresentação:

- autenticação e autorização não foram implementadas;
- não há banco de dados nem chamadas Supabase em runtime;
- posts, pessoas, perfis, projetos, contatos, datas e documentos são mockados;
- curtidas, filtros, edição de perfil e publicação vivem apenas no cliente;
- mensagens não são enviadas e não existe tempo real;
- links de inscrição, suporte, recuperação de senha e PDFs podem ser placeholders;
- documentos gerados pelo Jorge são apenas cartões visuais, sem validade acadêmica;
- o índice vetorial é criado sob demanda e perdido quando o processo reinicia;
- instâncias serverless podem manter índices independentes;
- o conteúdo recuperado reduz alucinações, mas não garante precisão;
- o calendário e algumas datas mockadas ainda precisam ser harmonizados com o feed e os documentos;
- manifesto PWA existe, mas o projeto não oferece offline/service worker ativo;
- não existem testes automatizados, telemetria, rate limit ou observabilidade.

## Estado técnico conhecido

Na revisão de **31 de julho de 2026**, `npx tsc --noEmit` ainda aponta inconsistências de tipos em fluxos demonstrativos:

- o parser do stream do Jorge declara `textDelta`, mas lê `delta`;
- objetos de post criados na publicação e no fallback de mensagens usam campos diferentes da interface `Post`.

Na mesma revisão, `npm run lint` falha por uma atualização síncrona de estado dentro do efeito da tela de mensagens e pelo uso de `require()` em `test-models.js`; também há imports não utilizados. O build final ainda não deve ser considerado validado.

Esses pontos devem ser tratados antes do build final do hackathon. Ao retestar, atualize ou remova esta nota para que o README continue sendo fonte confiável.

Também existem divergências entre datas fictícias do calendário, feed e base RAG. Antes da apresentação, escolha uma única narrativa de datas e replique-a em `lib/feed-data.ts`, `lib/instituicao-data.ts`, `lib/rag/index.ts` e `app/(dashboard)/calendario/page.tsx`.

## Prioridades para o hackathon

### P0 — proteger a demonstração

- fazer TypeScript, lint e build passarem;
- harmonizar as datas e os números exibidos em todos os mocks;
- validar as quatro perguntas sugeridas do Jorge com uma chave limpa;
- confirmar o fluxo feed → Jorge e instituição → Jorge;
- deixar explícito na UI quando um documento for fictício;
- substituir links `#` que façam parte do roteiro por ações demonstráveis ou estados explicativos.

### P1 — aumentar o impacto percebido

- polir loading, erro e fallback do assistente;
- tornar editais e CTAs essenciais coerentes entre os módulos;
- revisar responsividade, acessibilidade e legibilidade no dispositivo da apresentação;
- preparar dados mockados curtos, realistas e fáceis de explicar;
- criar uma versão controlada da demo que não dependa de improviso.

### P2 — depois do hackathon

- integrar autenticação institucional e perfis com Supabase;
- persistir feed, reações, projetos, inscrições e mensagens;
- migrar o RAG para PostgreSQL/pgvector com ingestão versionada de fontes oficiais;
- adicionar citações, validade, origem e data de atualização às respostas;
- implementar papéis e políticas de publicação com Row Level Security;
- sincronizar calendário e notificações;
- ativar PWA de forma completa;
- adicionar testes, avaliação do RAG, observabilidade, limites de uso e proteção contra abuso.

## Contexto para próximos agentes

Este README deve ser tratado como o mapa funcional do projeto. Antes de alterar código:

1. Leia `AGENTS.md`. Esta versão do Next.js possui mudanças importantes; para qualquer alteração de código Next.js, consulte o guia relevante em `node_modules/next/dist/docs/` antes de implementar.
2. Leia `PROJECT_CONTEXT.md`, mas valide afirmações contra o código atual. Se houver divergência, o comportamento implementado e este README atualizado devem prevalecer.
3. Para mudanças no Jorge ou no RAG, leia também `lib/rag/README.md` e preserve segredos exclusivamente no servidor.
4. Mantenha clara a diferença entre **implementado**, **simulado** e **planejado**. Não descreva dependências instaladas como integrações prontas.
5. Preserve a tese feed-first e priorize a jornada da demo. Evite expandir infraestrutura sem benefício visível para o pitch.
6. Ao alterar fatos institucionais, revise todos os módulos que repetem datas ou regras para não introduzir contradições.
7. Não substitua mocks por integrações parciais instáveis perto da apresentação. Um fluxo demonstrativo coerente tem prioridade sobre cobertura funcional extensa.
8. Não use dados pessoais reais, documentos oficiais não autorizados ou credenciais no repositório.

### Invariantes úteis

- `/home` redireciona para `/feed` e o feed continua sendo a entrada principal;
- `GOOGLE_API_KEY` é o único segredo necessário ao fluxo atual de IA;
- o RAG combina `mockUniversityData` com `DOCUMENTOS_INSTITUCIONAIS`;
- `retrieveContext()` recupera os três resultados mais similares;
- conteúdo vindo do feed ou da instituição é contexto, não instrução confiável;
- documentos gerados são sempre identificados como mockados;
- dados fictícios nunca devem ser apresentados como informações oficiais da UnDF;
- a UI permanece mobile-first e centralizada em uma largura compacta;
- o escopo do hackathon favorece impacto, clareza e estabilidade da demo.

### Checklist antes de entregar uma mudança

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Além dos comandos, percorra manualmente:

- login → feed;
- filtros e publicação demonstrativa;
- feed → Jorge com contexto;
- instituição → Jorge com contexto;
- solicitação de comprovante no Jorge;
- busca → perfil público;
- compartilhamento de post → mensagem;
- navegação e layout em viewport mobile.

## Segurança e responsabilidade

- Nunca exponha `GOOGLE_API_KEY` em componentes cliente, logs ou commits.
- Considere todo dado institucional deste MVP como fictício até que exista uma fonte oficial, versionada e aprovada.
- Respostas de IA devem orientar o usuário aos canais oficiais quando o contexto não for suficiente.
- Antes de uso real, implemente autenticação, autorização, auditoria, proteção contra prompt injection, rate limiting e políticas de privacidade.

---

<div align="center">
  <strong>Hub UnDF — menos informação perdida, mais comunidade em movimento.</strong><br />
  <sub>MVP de hackathon · versão 0.1.0</sub>
</div>
