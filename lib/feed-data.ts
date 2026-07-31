/**
 * lib/feed-data.ts
 *
 * Dados mockados do Feed Colaborativo.
 * Separados da page para reutilização em componentes cliente.
 * Em produção, substituir por chamadas Supabase.
 */

export type PostTipo =
  | "comunicado"
  | "evento"
  | "pibic"
  | "iniciativa"
  | "grupo-estudo";

export type AutorRole = "gestao" | "aluno";

export interface Post {
  id: string;
  autor: string;
  cargo: string;
  iniciais: string;
  avatarUrl?: string;
  tipo: PostTipo;
  autorRole: AutorRole;
  conteudo: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
  tempo: string;
  curtidas: number;
  comentarios: number;
}

export const FEED_POSTS: Post[] = [
  {
    id: "post-001",
    autor: "Reitoria UnDF",
    cargo: "Assessoria de Comunicação",
    iniciais: "RU",
    tipo: "comunicado",
    autorRole: "gestao",
    conteudo:
      "Informamos que o calendário acadêmico de 2026/2 foi aprovado pelo Conselho Universitário. As aulas do segundo semestre terão início em 10 de agosto. Acesse o Portal do Aluno para conferir todas as datas.",
    tempo: "há 2 horas",
    curtidas: 84,
    comentarios: 12,
  },
  {
    id: "post-002",
    autor: "Pró-Reitoria Acadêmica",
    cargo: "Coordenadoria de Graduação",
    iniciais: "PA",
    tipo: "pibic",
    autorRole: "gestao",
    conteudo:
      "ATENÇÃO: O prazo de inscrições para a Semana de Iniciação Científica (PIBIC 2026/2) foi prorrogado até 30 de julho. Estudantes de todos os cursos podem submeter trabalhos. Mais informações na Resolução PRA-2026/12.",
    imageUrl:
      "https://images.unsplash.com/photo-1532094349884-543559c90073?w=800&q=80",
    ctaLabel: "Inscrever-se no PIBIC",
    ctaHref: "#",
    tempo: "há 1 dia",
    curtidas: 52,
    comentarios: 7,
  },
  {
    id: "post-003",
    autor: "Liga Acadêmica de Tecnologia",
    cargo: "Iniciativa Estudantil",
    iniciais: "LT",
    tipo: "evento",
    autorRole: "gestao",
    conteudo:
      "🚀 Hackathon UnDF 2026 está chegando! 48 horas de desenvolvimento, mentorias com profissionais do mercado e prêmios incríveis. Inscrições abertas para times de 2 a 4 pessoas. Data: 15 e 16 de agosto. Garanta sua vaga!",
    imageUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
    ctaLabel: "Inscrever-se no Evento",
    ctaHref: "#",
    tempo: "há 2 dias",
    curtidas: 210,
    comentarios: 44,
  },
  {
    id: "post-004",
    autor: "Coletivo Sustentável UnDF",
    cargo: "Iniciativa Estudantil",
    iniciais: "CS",
    tipo: "iniciativa",
    autorRole: "aluno",
    conteudo:
      "🌱 Lançamos o projeto \"Campus Verde\"! Nossa meta é instalar 20 pontos de coleta seletiva no campus até setembro. Precisamos de voluntários para as equipes de conscientização e logística. Venha fazer parte!",
    imageUrl:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80",
    tempo: "há 5 horas",
    curtidas: 137,
    comentarios: 29,
  },
  {
    id: "post-005",
    autor: "Grupo de Estudos de Algoritmos",
    cargo: "Grupo de Estudo · Estudantil",
    iniciais: "GE",
    tipo: "grupo-estudo",
    autorRole: "aluno",
    conteudo:
      "Nosso grupo de estudos de Algoritmos Avançados está com vagas abertas! Nos reunimos toda terça e quinta das 18h às 20h no Lab B-204. Ideal para quem quer se preparar para entrevistas e olimpíadas. Junte-se a nós!",
    ctaLabel: "Participar do Grupo",
    ctaHref: "#",
    tempo: "há 3 horas",
    curtidas: 65,
    comentarios: 18,
  },
  {
    id: "post-006",
    autor: "Reitoria UnDF",
    cargo: "Gabinete do Reitor",
    iniciais: "RU",
    tipo: "comunicado",
    autorRole: "gestao",
    conteudo:
      "A UnDF firmou parceria com 3 universidades federais para intercâmbio acadêmico sem custos adicionais. São 50 vagas disponíveis para estudantes do 3º ao 6º período. As candidaturas abrem na próxima segunda-feira.",
    imageUrl:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    ctaLabel: "Inscrever-se no Intercâmbio",
    ctaHref: "#",
    tempo: "há 4 dias",
    curtidas: 301,
    comentarios: 67,
  },
  {
    id: "post-007",
    autor: "Diretório Central dos Estudantes",
    cargo: "Representação Estudantil",
    iniciais: "DC",
    tipo: "iniciativa",
    autorRole: "aluno",
    conteudo:
      "Resultado da assembleia estudantil: por 78% dos votos, aprovamos a proposta de ampliação do horário da biblioteca universitária para 24h durante o período de provas. Encaminharemos a pauta à Reitoria na próxima semana.",
    tempo: "há 3 dias",
    curtidas: 189,
    comentarios: 33,
  },
  {
    id: "post-008",
    autor: "Grupo de Extensão Conecta",
    cargo: "Grupo de Estudo · Extensão",
    iniciais: "GC",
    tipo: "grupo-estudo",
    autorRole: "aluno",
    conteudo:
      "📡 O grupo Conecta Comunidade abre novas vagas para voluntários! Trabalhamos com inclusão digital em comunidades do entorno do campus. Atividades aos sábados de manhã. Sem pré-requisitos, só disposição!",
    ctaLabel: "Participar do Projeto",
    ctaHref: "#",
    tempo: "há 6 horas",
    curtidas: 44,
    comentarios: 9,
  },
];

/** Filtros disponíveis no feed */
export const FEED_FILTERS = [
  { key: "todos", label: "Todos" },
  { key: "comunicado", label: "Comunicados" },
  { key: "evento", label: "Eventos" },
  { key: "pibic", label: "PIBIC" },
  { key: "iniciativa", label: "Iniciativas" },
  { key: "grupo-estudo", label: "Grupos de Estudo" },
] as const;

/** Contatos mockados para o modal de DMs */
export const MOCK_CONTACTS = [
  { id: "c1", nome: "Ana Beatriz", iniciais: "AB", curso: "Direito" },
  { id: "c2", nome: "Carlos Lima", iniciais: "CL", curso: "Eng. de Software" },
  { id: "c3", nome: "Fernanda Souza", iniciais: "FS", curso: "Psicologia" },
  { id: "c4", nome: "Gabriel Mota", iniciais: "GM", curso: "Medicina" },
  { id: "c5", nome: "Helena Costa", iniciais: "HC", curso: "Administração" },
  { id: "c6", nome: "Igor Prado", iniciais: "IP", curso: "Eng. Civil" },
];
