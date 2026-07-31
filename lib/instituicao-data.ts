/**
 * lib/instituicao-data.ts
 *
 * Documentos institucionais mockados da aba "Instituição".
 * Os textos de `resumo` + `conteudoCompleto` são injetados no RAG do Jorge,
 * permitindo que ele responda perguntas sobre estes documentos.
 */

export type DocumentoCategoria = "edital" | "resolucao" | "formulario";

export interface Documento {
  id: string;
  titulo: string;
  categoria: DocumentoCategoria;
  numero: string;
  data: string;
  resumo: string;
  /** Texto mais completo para injeção no RAG */
  conteudoCompleto: string;
  pdfUrl?: string;
}

export const DOCUMENTOS_INSTITUCIONAIS: Documento[] = [
  // ── Editais ─────────────────────────────────────────────────────────────────
  {
    id: "doc-001",
    titulo: "Edital de Monitoria 2026/2",
    categoria: "edital",
    numero: "PROGRAD-2026/08",
    data: "12/07/2026",
    resumo:
      "Abre inscrições para bolsistas e voluntários de monitoria nas disciplinas de graduação do segundo semestre de 2026.",
    conteudoCompleto:
      "O Edital PROGRAD-2026/08 de Monitoria 2026/2 abre inscrições de 12 a 23 de agosto de 2026 pelo Portal do Aluno. São oferecidas 60 vagas de monitor bolsista (R$ 500/mês) e vagas ilimitadas de monitor voluntário. Requisitos: estar regularmente matriculado, ter sido aprovado na disciplina com nota mínima 7,0 e não ter reprovação por frequência no semestre anterior. As atividades têm carga horária de 12 horas semanais.",
    pdfUrl: "#",
  },
  {
    id: "doc-002",
    titulo: "Edital PIBIC 2026/2",
    categoria: "edital",
    numero: "PRA-2026/12",
    data: "01/07/2026",
    resumo:
      "Inscrições para o Programa Institucional de Bolsas de Iniciação Científica, com 40 vagas e bolsa de R$ 700/mês.",
    conteudoCompleto:
      "O Edital PRA-2026/12 do PIBIC 2026/2 oferece 40 bolsas mensais de R$ 700 para alunos de graduação realizarem pesquisa científica sob orientação de docente. Prazo de inscrição prorrogado até 30 de julho de 2026. Requisitos: estar matriculado em pelo menos 12 créditos, IRA mínimo de 6,0 e não receber outra bolsa acadêmica. Submissão de projeto via SIGPIBIC. Resultados em 15 de agosto.",
    pdfUrl: "#",
  },
  {
    id: "doc-003",
    titulo: "Edital de Bolsa de Extensão 2026/2",
    categoria: "edital",
    numero: "PROEX-2026/05",
    data: "20/06/2026",
    resumo:
      "Programa de extensão universitária com 30 vagas de bolsistas para projetos de impacto social na comunidade do DF.",
    conteudoCompleto:
      "O Edital PROEX-2026/05 de Extensão 2026/2 disponibiliza 30 bolsas de R$ 600/mês para estudantes participarem de projetos de extensão com foco em impacto social. Inscrições até 10 de agosto pelo Portal do Aluno. Carga horária: 20 horas semanais. Não é permitido acumular com outras bolsas. Duração: agosto a dezembro de 2026.",
    pdfUrl: "#",
  },

  // ── Resoluções ───────────────────────────────────────────────────────────────
  {
    id: "doc-004",
    titulo: "Resolução de Trancamento de Matrícula",
    categoria: "resolucao",
    numero: "CONSUNI-2024/03",
    data: "15/03/2024",
    resumo:
      "Regulamenta os procedimentos e prazos para trancamento total ou parcial de matrícula na graduação.",
    conteudoCompleto:
      "A Resolução CONSUNI-2024/03 regulamenta o trancamento de matrícula na UnDF. O trancamento parcial (de disciplinas) deve ser solicitado até 28 de agosto de 2026, via Portal do Aluno, sem necessidade de justificativa. O trancamento total (do semestre) pode ser solicitado até o mesmo prazo e é limitado a 2 semestres durante o curso. Trancamentos por motivos de saúde devidamente comprovados não entram na contagem. O aluno mantém o vínculo institucional durante o trancamento.",
    pdfUrl: "#",
  },
  {
    id: "doc-005",
    titulo: "Resolução de Aproveitamento de Estudos",
    categoria: "resolucao",
    numero: "PROGRAD-2023/11",
    data: "10/11/2023",
    resumo:
      "Define critérios para aproveitamento de disciplinas cursadas em outras instituições de ensino superior.",
    conteudoCompleto:
      "A Resolução PROGRAD-2023/11 estabelece que o aluno pode solicitar aproveitamento de disciplinas cursadas em IES reconhecidas pelo MEC. O processo é iniciado pelo requerimento no Portal do Aluno com upload do histórico e ementa. O colegiado do curso tem 30 dias para emitir parecer. São aproveitadas disciplinas com carga horária de pelo menos 75% da disciplina equivalente na UnDF e nota igual ou superior a 5,0 (ou conceito equivalente).",
    pdfUrl: "#",
  },

  // ── Formulários ──────────────────────────────────────────────────────────────
  {
    id: "doc-006",
    titulo: "Requerimento de Comprovante de Matrícula",
    categoria: "formulario",
    numero: "FORM-DAA-001",
    data: "01/01/2026",
    resumo:
      "Formulário para solicitação de comprovante de matrícula, disponível no Portal do Aluno ou na DAA.",
    conteudoCompleto:
      "O comprovante de matrícula da UnDF pode ser obtido diretamente pelo Portal do Aluno, seção Documentos, sem custo. Para versão com assinatura digital e QR Code de validação, preencher o Formulário FORM-DAA-001 e enviar para daa@undf.edu.br. Prazo de emissão: até 3 dias úteis. O documento é gerado automaticamente pelo sistema acadêmico e tem validade de 90 dias.",
    pdfUrl: "#",
  },
  {
    id: "doc-007",
    titulo: "Formulário de Passe Livre Estudantil",
    categoria: "formulario",
    numero: "FORM-DAA-007",
    data: "01/01/2026",
    resumo:
      "Solicitação do benefício de gratuidade no transporte público para estudantes de baixa renda regularmente matriculados.",
    conteudoCompleto:
      "O Passe Livre Estudantil da UnDF é concedido a alunos regularmente matriculados com renda familiar per capita de até 1,5 salário mínimo. Documentos exigidos: comprovante de matrícula, declaração de renda, comprovante de residência e CPF. Preencher o Formulário FORM-DAA-007 e entregar presencialmente na DAA ou enviar digitalizado para passalivre@undf.edu.br. Renovação semestral obrigatória.",
    pdfUrl: "#",
  },
  {
    id: "doc-008",
    titulo: "Requerimento Geral de Serviços Acadêmicos",
    categoria: "formulario",
    numero: "FORM-DAA-000",
    data: "01/01/2026",
    resumo:
      "Formulário genérico para solicitação de serviços acadêmicos não cobertos por formulários específicos.",
    conteudoCompleto:
      "O Requerimento Geral FORM-DAA-000 é utilizado para solicitações de colação de grau antecipada, revisão de frequência, segunda chamada de avaliações e outros serviços sem formulário próprio. Deve ser entregue na DAA com documentação comprobatória. Prazo de análise: até 10 dias úteis. O resultado é comunicado por e-mail institucional.",
    pdfUrl: "#",
  },
];

/** Categorias para os filtros da aba Instituição */
export const CATEGORIAS_FILTROS = [
  { key: "todos", label: "Todos" },
  { key: "edital", label: "Editais" },
  { key: "resolucao", label: "Resoluções" },
  { key: "formulario", label: "Formulários" },
] as const;

/**
 * Extrai os textos completos dos documentos para serem injetados
 * no vector store do RAG do Jorge.
 */
export function getDocumentosParaRAG(): string[] {
  return DOCUMENTOS_INSTITUCIONAIS.map(
    (doc) =>
      `[${doc.numero}] ${doc.titulo} (${doc.data}): ${doc.conteudoCompleto}`,
  );
}
