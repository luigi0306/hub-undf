# Módulo RAG do assistente Jorge

## Visão geral

Este diretório contém o núcleo de Retrieval-Augmented Generation (RAG) do
assistente virtual do Hub UnDF. No MVP, o mascote Jorge responde a dúvidas
acadêmicas usando uma pequena base fictícia sobre editais, calendário,
auxílios, grupos de estudo e eventos.

O objetivo é demonstrar o fluxo completo de RAG durante o hackathon sem
depender de banco de dados, migrações ou infraestrutura externa. A base é
vetorizada com o Google Gemini e armazenada em um `MemoryVectorStore` do
LangChain.js. Nada é gravado em disco.

> **Importante:** todos os fatos de `mockUniversityData` são fictícios e não
> devem ser tratados como informações oficiais da UnDF.

## Estrutura

```text
lib/rag/
├── index.ts   # Dados mockados, modelos, recuperação e geração da resposta
└── README.md  # Arquitetura, configuração, uso e evolução do módulo
```

O arquivo `index.ts` exporta:

- `askMascot(question: string): Promise<string>`: entrada pública principal;
- `mockUniversityData`: base de conhecimento fictícia;
- `EMBEDDING_MODEL`: identificador `text-embedding-004`;
- `CHAT_MODEL`: identificador `gemini-1.5-pro`.

O módulo importa `server-only`. Isso faz o Next.js rejeitar uma importação
acidental em um Client Component e protege a chave do Google contra inclusão
no bundle do navegador.

## Arquitetura do fluxo

```mermaid
flowchart LR
    A[mockUniversityData] --> B[Documentos LangChain]
    B --> C[text-embedding-004]
    C --> D[MemoryVectorStore]
    Q[Pergunta do aluno] --> E[Embedding da pergunta]
    E --> D
    D -->|similaritySearch: top 1| F[Fato mais semelhante]
    F --> G[createStuffDocumentsChain]
    Q --> G
    G --> H[gemini-1.5-pro]
    H --> I[Resposta do Jorge]
```

### 1. Ingestão

`mockUniversityData` é um array de strings. Cada string é transformada em um
`Document` do LangChain com:

- `pageContent`: o texto do fato;
- `metadata.source`: identifica a origem como base mockada;
- `metadata.factId`: número sequencial do fato.

Neste MVP não há leitura de PDF, site, edital real ou banco de dados.

### 2. Embedding

`GoogleGenerativeAIEmbeddings` envia o conteúdo dos documentos ao modelo
`text-embedding-004`. O modelo converte cada texto em um vetor numérico que
representa seu significado semântico.

Na primeira chamada de `askMascot` de cada processo, o índice é criado sob
demanda. A Promise do `MemoryVectorStore` é mantida no escopo do módulo para
evitar vetorizar novamente os mesmos fatos a cada mensagem. Se a criação
falhar, o cache é limpo para permitir uma nova tentativa.

### 3. Vector store em memória

O `MemoryVectorStore` mantém documentos e vetores exclusivamente na memória
RAM do processo Node.js. Ele executa uma busca exata por similaridade.

Consequências importantes:

- não existe persistência entre reinicializações;
- cada processo ou instância da aplicação cria seu próprio índice;
- o primeiro pedido após iniciar uma instância inclui o custo de ingestão;
- novos fatos exigem reinicialização ou uma rotina explícita de reindexação;
- a solução é adequada para demonstração e bases pequenas, não para produção.

### 4. Recuperação

A pergunta também é convertida em embedding. Em seguida,
`similaritySearch(question, 1)` recupera exatamente **um** documento: o fato
semanticamente mais próximo da dúvida. Esse é o `top 1` exigido para o MVP.

Como somente um fato entra no contexto, perguntas que dependam de combinar
duas regras podem produzir uma resposta incompleta. Esse comportamento é
intencional nesta versão.

### 5. Geração com o LLM

`createStuffDocumentsChain` insere o documento recuperado no campo
`{context}` do prompt e envia ao `gemini-1.5-pro`:

- a persona do Jorge;
- regras para responder somente com o contexto;
- o fato recuperado;
- a pergunta original.

O prompt instrui o mascote a não inventar informações. Quando o contexto não
for suficiente, Jorge deve orientar o aluno a consultar os canais oficiais.
A temperatura `0.2` reduz variações e favorece respostas objetivas.

## Configuração de ambiente

### Pré-requisitos

- Node.js compatível com a versão do Next.js declarada no `package.json`;
- dependências do projeto instaladas;
- uma chave válida da API Gemini criada no
  [Google AI Studio](https://aistudio.google.com/app/apikey).

As dependências específicas deste módulo são:

```bash
npm install langchain @langchain/core @langchain/classic @langchain/google-genai server-only
```

Em um clone deste repositório, normalmente basta instalar o lockfile inteiro:

```bash
npm install
```

### Variável obrigatória

Crie o arquivo `.env.local` **na raiz do projeto**, ao lado de `package.json`:

```dotenv
GOOGLE_API_KEY=sua_chave_do_google_ai_studio
```

Reinicie `npm run dev` depois de criar ou alterar esse arquivo.

Não use o prefixo `NEXT_PUBLIC_`. A chave deve existir somente no servidor e
o `.gitignore` do projeto já ignora arquivos `.env*`. Nunca envie a chave ao
Git, ao navegador, a logs ou a mensagens de erro retornadas pela API.

Somente `GOOGLE_API_KEY` é necessária. As constantes com os modelos ficam no
código para tornar a configuração do MVP explícita:

| Finalidade | Modelo |
| --- | --- |
| Embeddings dos fatos e da pergunta | `text-embedding-004` |
| Geração da resposta | `gemini-1.5-pro` |

Os identificadores acima seguem o escopo do hackathon. Se a API responder que
um modelo não está disponível para a chave ou região usada, confirme a
disponibilidade no Google AI Studio antes de alterar as constantes: trocar o
modelo é uma decisão de manutenção e pode mudar custo e comportamento.

## Guia de uso

### Regra principal

Importe `askMascot` apenas em código executado no servidor, como Route
Handlers, Server Actions ou outros módulos server-side. A página atual do
assistente é um Client Component e, portanto, não deve importar este módulo
diretamente.

### Uso em outro módulo de servidor

```ts
import { askMascot } from "@/lib/rag";

const answer = await askMascot(
  "Quando termina o prazo para trancar disciplinas?",
);

console.log(answer);
```

A função recebe uma `string` e devolve `Promise<string>`. Perguntas vazias
geram erro antes de qualquer chamada externa. A ausência de `GOOGLE_API_KEY`
também produz um erro explícito.

### Exposição segura para a interface com um Route Handler

Para ligar o Client Component do chat ao RAG, uma integração possível é criar
`app/api/mascot/route.ts`:

```ts
import { askMascot } from "@/lib/rag";

export async function POST(request: Request) {
  const body: unknown = await request.json();

  if (
    typeof body !== "object" ||
    body === null ||
    !("question" in body) ||
    typeof body.question !== "string"
  ) {
    return Response.json(
      { error: "Envie o campo question como texto." },
      { status: 400 },
    );
  }

  try {
    const answer = await askMascot(body.question);
    return Response.json({ answer });
  } catch {
    return Response.json(
      { error: "Não foi possível consultar o assistente agora." },
      { status: 500 },
    );
  }
}
```

O cliente chamaria o endpoint sem conhecer a chave:

```ts
const response = await fetch("/api/mascot", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question: "Quando acontece a feira de estágios?" }),
});

if (!response.ok) {
  throw new Error("Falha ao consultar o assistente.");
}

const data: { answer: string } = await response.json();
console.log(data.answer);
```

O Route Handler acima é um exemplo de integração, não um arquivo já criado
por este módulo. Antes de produção, adicione autenticação, limite de tamanho
da pergunta, rate limiting, timeout, observabilidade e tratamento de erros
por categoria.

### Executando no projeto

1. Configure `GOOGLE_API_KEY` em `.env.local`.
2. Instale as dependências com `npm install`.
3. Inicie o Next.js:

   ```bash
   npm run dev
   ```

4. Chame `askMascot` a partir de código do servidor ou implemente o Route
   Handler do exemplo.

Perguntas úteis para uma verificação manual:

```text
Quando abrem as inscrições para monitoria?
Quais são as regras do auxílio permanência?
Onde e quando acontece o grupo de Algoritmos?
Qual é a data da feira de estágios?
```

## Comportamento e limitações conhecidas

- Os dados são deliberadamente fictícios.
- A primeira chamada de cada instância é mais lenta porque cria os embeddings.
- O índice desaparece quando o processo termina.
- Ambientes serverless podem manter várias cópias independentes do índice.
- A recuperação usa somente `top 1`.
- Não há histórico de conversa; cada pergunta é independente.
- Não há fontes oficiais, citações, filtros por curso ou controle de versão.
- As chamadas de embedding e geração consomem cota da API Google.
- RAG reduz alucinações, mas não garante precisão absoluta da resposta.

## Alterando os dados mockados

Edite somente o array `mockUniversityData` em `index.ts`, mantendo cada fato
autossuficiente. Inclua no mesmo texto a data, regra, local ou valor necessário
para responder, porque a recuperação entrega apenas um fato ao LLM.

Após alterar os dados, reinicie o processo de desenvolvimento para descartar
o índice antigo mantido em memória.

## Próximos passos pós-hackathon

Para migrar do `MemoryVectorStore` para Supabase com PostgreSQL/pgvector, o
contrato público de `askMascot(question)` pode ser preservado. A mudança fica
concentrada nas etapas de ingestão e recuperação:

1. Habilitar a extensão `vector` no PostgreSQL e criar uma tabela com texto,
   embedding, metadados, fonte, versão e data de atualização.
2. Substituir `MemoryVectorStore` por um vector store compatível com
   Supabase/pgvector ou por uma camada de repositório própria.
3. Separar a ingestão do caminho de perguntas. Um job administrativo deve
   carregar editais reais, extrair texto, dividir documentos em chunks,
   gerar embeddings e executar `upsert`.
4. Na função de pergunta, gerar apenas o embedding da consulta e buscar os
   chunks mais semelhantes no banco.
5. Definir dimensões e índice vetorial compatíveis com o modelo de embedding.
   Uma troca de modelo normalmente exige reindexar todos os documentos.
6. Armazenar metadados úteis para filtros e citações: curso, campus, tipo de
   documento, vigência, URL oficial e número do edital.
7. Implementar políticas de acesso, Row Level Security, rotação de chaves,
   observabilidade, retries, timeouts e limites de custo.
8. Avaliar aumentar o `top k`, aplicar limiar mínimo de similaridade e incluir
   as fontes na resposta.
9. Criar testes de recuperação e um conjunto de perguntas de referência para
   comparar qualidade antes e depois da migração.

Depois da migração, o fluxo esperado será:

```text
Ingestão offline: fonte oficial -> chunks -> embeddings -> pgvector
Pergunta online: pergunta -> embedding -> busca pgvector -> prompt -> Gemini
```

Essa separação evita recalcular embeddings de documentos durante uma pergunta,
permite persistência entre deploys e oferece uma única base compartilhada por
todas as instâncias da aplicação.

## Notas para manutenção por pessoas e agentes de IA

Ao modificar este módulo, preserve estas invariantes do MVP até que haja uma
decisão explícita de arquitetura:

- `askMascot` continua sendo assíncrona, exportada e recebe uma pergunta;
- `mockUniversityData` continua sendo um array de strings;
- a recuperação retorna `top 1`;
- o contexto chega à `createStuffDocumentsChain` pela chave `context`;
- segredos continuam restritos ao servidor;
- fatos não recuperados não devem ser inventados;
- dados em memória nunca são apresentados como oficiais.

Valide mudanças com:

```bash
npx tsc --noEmit
npm run lint
npm run build
```
