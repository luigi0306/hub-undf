export type ProposalStatus =
  | "received"
  | "awaiting_support"
  | "under_review"
  | "forwarded"
  | "public_consultation"
  | "approved"
  | "in_progress"
  | "completed"
  | "rejected";

export type ProposalUrgency = "low" | "medium" | "high";

export interface ProposalTimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  responsibleUnit?: string;
}

export interface OfficialResponse {
  date: string;
  title: string;
  summary: string;
  responsibleUnit: string;
}

export interface Proposal {
  id: string;
  title: string;
  summary: string;
  problem: string;
  suggestedSolution: string;
  affectedAudience: string;
  category: string;
  campusOrUnit: string;
  urgency: ProposalUrgency;
  status: ProposalStatus;
  supportCount: number;
  createdAt: string;
  responsibleUnit: string;
  authorDisplayName: string;
  isOfficialResponseAvailable: boolean;
  timeline: ProposalTimelineItem[];
  nextStep: string;
  officialResponse?: OfficialResponse;
}

export interface ConsultationOption {
  id: string;
  label: string;
  voteCount: number;
}

export interface PublicConsultation {
  id: string;
  question: string;
  description: string;
  deadline: string;
  participantCount: number;
  options: ConsultationOption[];
  summary: string;
  responsibleUnit: string;
}

export const PROPOSAL_CATEGORIES = [
  "Ensino",
  "Pesquisa",
  "Extensão",
  "Assistência estudantil",
  "Infraestrutura",
  "Acessibilidade",
  "Tecnologia",
  "Sustentabilidade",
  "Convivência",
  "Comunicação",
] as const;

export const CAMPUS_OPTIONS = [
  "Campus Norte",
  "Campus Sul",
  "Unidade Acadêmica Central",
  "Toda a UnDF",
] as const;

export const PROPOSALS: Proposal[] = [
  {
    id: "ampliacao-horario-biblioteca",
    title: "Ampliação do horário da biblioteca",
    summary:
      "Abrir a biblioteca até mais tarde em dias definidos para atender estudantes do turno noturno.",
    problem:
      "Estudantes do turno noturno chegam ao campus após o expediente de trabalho e encontram pouco tempo para usar o acervo, as mesas de estudo e os computadores da biblioteca.",
    suggestedSolution:
      "Realizar um piloto com funcionamento até 22h30, de terça a quinta-feira, durante oito semanas. Após o período, avaliar procura, segurança e custo operacional.",
    affectedAudience:
      "Estudantes do turno noturno e pessoas que dependem da infraestrutura do campus para estudar.",
    category: "Infraestrutura",
    campusOrUnit: "Campus Norte",
    urgency: "high",
    status: "under_review",
    supportCount: 148,
    createdAt: "2026-07-08",
    responsibleUnit: "Pró-Reitoria de Administração",
    authorDisplayName: "Marina A. · estudante",
    isOfficialResponseAvailable: true,
    nextStep:
      "A unidade responsável apresentará a análise de viabilidade até 12 de agosto de 2026.",
    officialResponse: {
      date: "2026-07-29",
      title: "Análise de viabilidade iniciada",
      summary:
        "A Pró-Reitoria informou que está levantando demanda, equipe e custos para um piloto de horário ampliado. A atualização não representa aprovação da proposta.",
      responsibleUnit: "Pró-Reitoria de Administração",
    },
    timeline: [
      {
        id: "bib-01",
        date: "2026-07-08",
        title: "Proposta recebida",
        description:
          "A ideia foi publicada na demonstração do Conecta UnDF e ficou disponível para apoios.",
      },
      {
        id: "bib-02",
        date: "2026-07-09",
        title: "Análise inicial",
        description:
          "O conteúdo foi classificado como tema de infraestrutura e permanência estudantil.",
        responsibleUnit: "Equipe demonstrativa Conecta UnDF",
      },
      {
        id: "bib-03",
        date: "2026-07-15",
        title: "Apoio da comunidade",
        description:
          "A proposta atingiu o marco demonstrativo de 100 apoios da comunidade acadêmica.",
      },
      {
        id: "bib-04",
        date: "2026-07-22",
        title: "Encaminhamento",
        description:
          "A pauta foi encaminhada para avaliação de operação, segurança e disponibilidade de equipe.",
        responsibleUnit: "Pró-Reitoria de Administração",
      },
      {
        id: "bib-05",
        date: "2026-07-29",
        title: "Resposta institucional",
        description:
          "A unidade confirmou o início de uma análise de viabilidade para um projeto-piloto.",
        responsibleUnit: "Pró-Reitoria de Administração",
      },
    ],
  },
  {
    id: "divulgacao-pesquisa-extensao",
    title: "Melhorar a divulgação de pesquisa e extensão",
    summary:
      "Criar uma rotina única de divulgação para que editais, projetos e vagas cheguem ao feed no momento certo.",
    problem:
      "Oportunidades de pesquisa e extensão são divulgadas em canais diferentes, o que dificulta encontrar prazos e requisitos com antecedência.",
    suggestedSolution:
      "Publicar oportunidades com antecedência mínima, selo de origem e lembretes no feed do Hub UnDF, ligados ao documento institucional correspondente.",
    affectedAudience:
      "Estudantes interessados em iniciação científica, extensão, bolsas e projetos acadêmicos.",
    category: "Comunicação",
    campusOrUnit: "Toda a UnDF",
    urgency: "medium",
    status: "awaiting_support",
    supportCount: 87,
    createdAt: "2026-07-17",
    responsibleUnit: "Assessoria de Comunicação",
    authorDisplayName: "Coletivo Pesquisa Aberta",
    isOfficialResponseAvailable: false,
    nextStep:
      "A proposta seguirá para análise inicial ao alcançar o marco demonstrativo de 100 apoios.",
    timeline: [
      {
        id: "com-01",
        date: "2026-07-17",
        title: "Proposta recebida",
        description:
          "A ideia foi publicada com foco na integração entre oportunidades e o feed do Hub UnDF.",
      },
      {
        id: "com-02",
        date: "2026-07-18",
        title: "Validação de escopo",
        description:
          "O tema foi classificado em comunicação e relacionado a pesquisa e extensão.",
        responsibleUnit: "Equipe demonstrativa Conecta UnDF",
      },
      {
        id: "com-03",
        date: "2026-07-30",
        title: "Apoios em andamento",
        description:
          "A comunidade continua apoiando a proposta antes do encaminhamento demonstrativo.",
      },
    ],
  },
  {
    id: "espacos-convivencia-estudo",
    title: "Mais espaços de convivência e estudo coletivo",
    summary:
      "Reorganizar áreas ociosas com mesas, tomadas e recursos acessíveis para estudo e convivência.",
    problem:
      "Nos intervalos, há poucos locais confortáveis para trabalhos em grupo, descanso e integração entre estudantes de cursos diferentes.",
    suggestedSolution:
      "Implantar dois ambientes-piloto com mobiliário modular, tomadas, sinalização acessível e regras de uso construídas com a comunidade.",
    affectedAudience:
      "Estudantes, docentes e técnicos que permanecem no campus entre atividades.",
    category: "Convivência",
    campusOrUnit: "Unidade Acadêmica Central",
    urgency: "medium",
    status: "in_progress",
    supportCount: 203,
    createdAt: "2026-06-24",
    responsibleUnit: "Diretoria de Infraestrutura",
    authorDisplayName: "Rafael S. · estudante",
    isOfficialResponseAvailable: true,
    nextStep:
      "A equipe demonstrativa prevê apresentar o desenho dos ambientes-piloto em 18 de agosto de 2026.",
    officialResponse: {
      date: "2026-07-25",
      title: "Proposta aprovada para piloto demonstrativo",
      summary:
        "A Diretoria informou que duas áreas serão avaliadas para receber mobiliário modular. Cronograma, orçamento e implantação exibidos são apenas parte do cenário do MVP.",
      responsibleUnit: "Diretoria de Infraestrutura",
    },
    timeline: [
      {
        id: "conv-01",
        date: "2026-06-24",
        title: "Proposta recebida",
        description:
          "A necessidade de espaços para estudo e convivência foi registrada na demonstração.",
      },
      {
        id: "conv-02",
        date: "2026-06-26",
        title: "Análise inicial",
        description:
          "Foram identificadas duas áreas potenciais para avaliação técnica.",
        responsibleUnit: "Diretoria de Infraestrutura",
      },
      {
        id: "conv-03",
        date: "2026-07-04",
        title: "Apoio da comunidade",
        description:
          "A proposta alcançou 150 apoios demonstrativos e recebeu contribuições de três cursos.",
      },
      {
        id: "conv-04",
        date: "2026-07-12",
        title: "Encaminhamento técnico",
        description:
          "A equipe iniciou a verificação de acessibilidade, energia e circulação dos espaços.",
        responsibleUnit: "Diretoria de Infraestrutura",
      },
      {
        id: "conv-05",
        date: "2026-07-25",
        title: "Resposta institucional",
        description:
          "A proposta foi aceita para detalhamento de dois ambientes-piloto demonstrativos.",
        responsibleUnit: "Diretoria de Infraestrutura",
      },
      {
        id: "conv-06",
        date: "2026-07-30",
        title: "Implementação em planejamento",
        description:
          "O desenho dos ambientes e a estimativa de recursos estão em preparação.",
        responsibleUnit: "Diretoria de Infraestrutura",
      },
    ],
  },
];

export const PUBLIC_CONSULTATIONS: PublicConsultation[] = [
  {
    id: "permanencia-estudantil-2026",
    question:
      "Qual ação deve ser priorizada para melhorar a permanência estudantil?",
    description:
      "Escolha uma prioridade para a comunidade discutir nesta consulta demonstrativa do MVP.",
    deadline: "2026-08-15",
    participantCount: 126,
    responsibleUnit: "Pró-Reitoria de Assuntos Estudantis",
    options: [
      {
        id: "biblioteca",
        label: "Ampliar o horário da biblioteca",
        voteCount: 42,
      },
      {
        id: "convivencia",
        label: "Melhorar os espaços de convivência",
        voteCount: 31,
      },
      {
        id: "auxilios",
        label: "Ampliar a divulgação de auxílios",
        voteCount: 37,
      },
      {
        id: "integracao",
        label: "Criar mais atividades de integração",
        voteCount: 16,
      },
    ],
    summary:
      "Nesta amostra demonstrativa, biblioteca e divulgação de auxílios concentram a maior parte das escolhas. Isso não representa uma consulta oficial nem uma análise real da comunidade.",
  },
];

export const PARTICIPATION_METRICS = {
  received: PROPOSALS.length,
  underReview: PROPOSALS.filter((proposal) => proposal.status === "under_review")
    .length,
  forwarded: PROPOSALS.filter((proposal) =>
    proposal.timeline.some((item) =>
      item.title.toLocaleLowerCase("pt-BR").includes("encaminhamento"),
    ),
  ).length,
  answered: PROPOSALS.filter(
    (proposal) => proposal.isOfficialResponseAvailable,
  ).length,
  completed: PROPOSALS.filter((proposal) => proposal.status === "completed")
    .length,
  openConsultations: PUBLIC_CONSULTATIONS.length,
  averageResponseDays: 8,
} as const;

export function getProposalById(id: string) {
  return PROPOSALS.find((proposal) => proposal.id === id);
}
