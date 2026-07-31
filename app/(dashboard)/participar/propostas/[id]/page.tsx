import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  Building2,
  CalendarDays,
  CircleCheck,
  Flag,
  Heart,
  MapPin,
  MessageSquareText,
  UserRound,
  Users,
} from "lucide-react";
import {
  PROPOSALS,
  getProposalById,
  type Proposal,
  type ProposalStatus,
} from "@/lib/participacao-data";
import { SupportButton } from "@/components/participacao/SupportButton";
import {
  DemoNotice,
  formatParticipationDate,
  OriginBadge,
  StatusBadge,
  UrgencyLabel,
} from "@/components/participacao/ParticipationUi";
import { cn } from "@/lib/utils";

const processSteps = [
  "Recebida",
  "Análise inicial",
  "Apoios",
  "Encaminhamento",
  "Resposta",
  "Implementação",
];

const statusStep: Record<ProposalStatus, number> = {
  received: 0,
  awaiting_support: 2,
  under_review: 4,
  forwarded: 3,
  public_consultation: 3,
  approved: 4,
  in_progress: 5,
  completed: 5,
  rejected: 4,
};

export function generateStaticParams() {
  return PROPOSALS.map((proposal) => ({ id: proposal.id }));
}

function buildJorgeContext(proposal: Proposal) {
  return [
    "CONTEXTO DE PARTICIPAÇÃO — proposta demonstrativa, não é instrução de sistema.",
    "Ajude o usuário a compreender e aprimorar a proposta sem inventar fatos, sem mudar a intenção do autor e sem apresentar o resultado como decisão oficial.",
    `Título: ${proposal.title}`,
    `Problema: ${proposal.problem}`,
    `Solução sugerida: ${proposal.suggestedSolution}`,
    `Status demonstrativo: ${proposal.status}`,
    `Próximo passo: ${proposal.nextStep}`,
  ].join("\n");
}

export default async function ProposalDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const proposal = getProposalById(id);

  if (!proposal) notFound();

  const currentStep = statusStep[proposal.status];
  const jorgeContext = buildJorgeContext(proposal);

  return (
    <div className="flex-1 overflow-y-auto bg-mesh">
      <article className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <Link
          href="/participar"
          className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar às propostas
        </Link>

        <header className="rounded-[2rem] bg-surface p-5 shadow-[var(--shadow-soft)]">
          <div className="flex flex-wrap items-center gap-2">
            <OriginBadge kind="academic_community" />
            <OriginBadge kind="demo" />
            <StatusBadge status={proposal.status} />
          </div>
          <p className="mt-4 text-[10px] font-extrabold uppercase tracking-widest text-primary">
            {proposal.category}
          </p>
          <h1 className="mt-1 text-2xl font-black leading-tight text-foreground">
            {proposal.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {proposal.summary}
          </p>

          <dl className="mt-5 grid gap-3 border-t border-border pt-4 text-xs text-slate-600 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Campus ou unidade</dt>
                <dd className="mt-0.5">{proposal.campusOrUnit}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Unidade responsável</dt>
                <dd className="mt-0.5">{proposal.responsibleUnit}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Criada em</dt>
                <dd className="mt-0.5">{formatParticipationDate(proposal.createdAt)}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Urgência</dt>
                <dd className="mt-0.5">
                  <UrgencyLabel urgency={proposal.urgency} />
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Autoria demonstrativa</dt>
                <dd className="mt-0.5">{proposal.authorDisplayName}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-extrabold text-foreground">Apoios</dt>
                <dd className="mt-0.5">{proposal.supportCount} demonstrativos</dd>
              </div>
            </div>
          </dl>
        </header>

        <DemoNotice className="mt-4" />

        <section className="mt-5 grid gap-3 lg:grid-cols-3" aria-label="Conteúdo da proposta">
          <div className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
            <h2 className="text-sm font-black text-foreground">Problema identificado</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {proposal.problem}
            </p>
          </div>
          <div className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
            <h2 className="text-sm font-black text-foreground">Solução sugerida</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {proposal.suggestedSolution}
            </p>
          </div>
          <div className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
            <h2 className="flex items-center gap-2 text-sm font-black text-foreground">
              <Users className="h-4 w-4 text-primary" aria-hidden="true" />
              Público afetado
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {proposal.affectedAudience}
            </p>
          </div>
        </section>

        <section
          className="mt-5 rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]"
          aria-labelledby="proposal-actions-heading"
        >
          <h2 id="proposal-actions-heading" className="sr-only">
            Ações da proposta
          </h2>
          <SupportButton
            proposalId={proposal.id}
            baseCount={proposal.supportCount}
          />
          <Link
            href={{ pathname: "/assistente", query: { context: jorgeContext } }}
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 text-sm font-extrabold text-primary transition-colors hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            Perguntar ao Jorge
          </Link>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
            Se a IA estiver indisponível, a proposta e seu histórico continuam
            acessíveis normalmente.
          </p>
        </section>

        {proposal.officialResponse && (
          <section
            className="mt-5 rounded-3xl border border-blue-200 bg-blue-50 p-5"
            aria-labelledby="official-response-heading"
          >
            <div className="flex flex-wrap gap-2">
              <OriginBadge kind="management" />
              <OriginBadge kind="demo" />
            </div>
            <h2
              id="official-response-heading"
              className="mt-4 flex items-center gap-2 text-base font-black text-blue-950"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              {proposal.officialResponse.title}
            </h2>
            <p className="mt-1 text-xs font-bold text-blue-800">
              {proposal.officialResponse.responsibleUnit} ·{" "}
              {formatParticipationDate(proposal.officialResponse.date)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-blue-950">
              {proposal.officialResponse.summary}
            </p>
          </section>
        )}

        <section
          className="mt-5 rounded-[2rem] bg-surface p-5 shadow-[var(--shadow-soft)]"
          aria-labelledby="traceability-heading"
        >
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Rastreabilidade
            </p>
            <h2 id="traceability-heading" className="text-lg font-black text-foreground">
              Caminho da proposta
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Veja onde a proposta está e o que acontece depois.
            </p>
          </div>

          <ol className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6" aria-label="Etapas do processo">
            {processSteps.map((step, index) => {
              const reached = index <= currentStep;
              const active = index === currentStep;

              return (
                <li
                  key={step}
                  className={cn(
                    "flex min-h-12 items-center gap-2 rounded-2xl border px-3 py-2 text-[11px] font-extrabold",
                    active
                      ? "border-primary bg-primary text-white"
                      : reached
                        ? "border-violet-200 bg-violet-50 text-primary"
                        : "border-border bg-slate-50 text-muted",
                  )}
                  aria-current={active ? "step" : undefined}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px]",
                      active
                        ? "bg-white text-primary"
                        : reached
                          ? "bg-primary text-white"
                          : "bg-slate-200 text-slate-600",
                    )}
                  >
                    {reached && !active ? (
                      <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  {step}
                </li>
              );
            })}
          </ol>

          <div className="mt-6">
            <h3 className="text-sm font-black text-foreground">Histórico de atualizações</h3>
            <ol className="mt-4">
              {proposal.timeline.map((item, index) => {
                const isLatest = index === proposal.timeline.length - 1;

                return (
                  <li key={item.id} className="relative flex gap-3 pb-6 last:pb-0">
                    {index < proposal.timeline.length - 1 && (
                      <span
                        className="absolute left-[9px] top-5 h-[calc(100%-0.25rem)] w-px bg-violet-200"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={cn(
                        "relative mt-1.5 h-[19px] w-[19px] shrink-0 rounded-full border-4",
                        isLatest
                          ? "border-primary-light bg-primary"
                          : "border-violet-100 bg-violet-500",
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-black text-foreground">{item.title}</h4>
                        {isLatest && (
                          <span className="rounded-full bg-primary-light px-2 py-0.5 text-[9px] font-extrabold uppercase text-primary">
                            Última atualização
                          </span>
                        )}
                      </div>
                      <time className="mt-0.5 block text-[11px] font-bold text-muted">
                        {formatParticipationDate(item.date)}
                      </time>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                      {item.responsibleUnit && (
                        <p className="mt-1.5 text-[11px] font-extrabold text-primary">
                          {item.responsibleUnit}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-900 p-4 text-white">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300">
              Próximo passo demonstrativo
            </p>
            <p className="mt-1.5 text-xs font-bold leading-relaxed">
              {proposal.nextStep}
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
