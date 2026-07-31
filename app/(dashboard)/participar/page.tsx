import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FilePlus2,
  HeartHandshake,
  Landmark,
  Lightbulb,
  Megaphone,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  PARTICIPATION_METRICS,
  PROPOSALS,
  PUBLIC_CONSULTATIONS,
} from "@/lib/participacao-data";
import { ProposalCard } from "@/components/participacao/ProposalCard";
import {
  DemoNotice,
  formatParticipationDate,
  OriginBadge,
  StatusBadge,
} from "@/components/participacao/ParticipationUi";

const quickMetrics = [
  {
    label: "Recebidas",
    value: PARTICIPATION_METRICS.received,
    icon: ClipboardCheck,
  },
  {
    label: "Em análise",
    value: PARTICIPATION_METRICS.underReview,
    icon: Clock3,
  },
  {
    label: "Respondidas",
    value: PARTICIPATION_METRICS.answered,
    icon: CheckCircle2,
  },
  {
    label: "Consultas",
    value: PARTICIPATION_METRICS.openConsultations,
    icon: Megaphone,
  },
];

const panelMetrics = [
  { label: "Propostas recebidas", value: PARTICIPATION_METRICS.received },
  { label: "Em análise", value: PARTICIPATION_METRICS.underReview },
  { label: "Encaminhadas", value: PARTICIPATION_METRICS.forwarded },
  { label: "Concluídas", value: PARTICIPATION_METRICS.completed },
];

const jorgeRoles = [
  {
    title: "Tradutor institucional",
    description: "Explica documentos, prazos e próximos passos em linguagem clara.",
    icon: Scale,
  },
  {
    title: "Facilitador de participação",
    description: "Organiza ideias em propostas sem mudar a autoria de quem escreveu.",
    icon: Lightbulb,
  },
  {
    title: "Sintetizador de consultas",
    description: "Demonstra como temas e consensos podem ser resumidos com transparência.",
    icon: BrainCircuit,
  },
];

export default function ParticiparPage() {
  const consultation = PUBLIC_CONSULTATIONS[0];
  const answeredProposals = PROPOSALS.filter(
    (proposal) => proposal.officialResponse,
  );

  return (
    <div className="flex-1 overflow-y-auto bg-mesh">
      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-5 sm:px-6 lg:space-y-10 lg:px-8 lg:py-7">
        <section
          className="overflow-hidden rounded-[2rem] bg-primary p-5 text-white shadow-[0_18px_45px_-20px_rgba(91,33,182,0.75)] lg:p-8"
          aria-labelledby="voz-undf-heading"
        >
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left lg:gap-8">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[1.75rem] bg-white/95 shadow-inner lg:h-40 lg:w-40">
              <Image
                src="/mascote-jorge.png"
                alt="Jorge, mascote roxo do Hub UnDF, acenando"
                fill
                priority
                sizes="(min-width: 1024px) 160px, 112px"
                className="object-cover scale-110"
              />
            </div>
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-yellow-300" aria-hidden="true" />
                Conecta UnDF
              </div>
              <h1 id="voz-undf-heading" className="text-xl font-black leading-tight lg:text-3xl">
                Sua ideia pode melhorar a UnDF.
              </h1>
              <p className="mt-2 text-xs font-bold leading-relaxed text-violet-100">
                Oi! Eu sou o Jorge. Estou aqui para ajudar sua voz a chegar mais
                longe na UnDF.
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-violet-50 lg:text-base">
            Conte uma ideia, apoie propostas da comunidade e acompanhe as respostas
            da Universidade.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/participar/nova"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-black text-primary transition-colors hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:col-span-2 lg:col-span-1"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              Criar uma proposta
            </Link>
            <a
              href="#propostas"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-violet-800 px-3 text-xs font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Explorar propostas
            </a>
            <Link
              href="/participar/consultas"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-violet-800 px-3 text-xs font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
              Participar de consultas
            </Link>
          </div>
        </section>

        <DemoNotice />

        <section aria-labelledby="quick-indicators-heading">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                Retrato do MVP
              </p>
              <h2 id="quick-indicators-heading" className="text-base font-black text-foreground">
                Indicadores rápidos
              </h2>
            </div>
            <span className="text-[10px] font-bold text-muted">Dados demonstrativos</span>
          </div>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {quickMetrics.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-3xl bg-surface p-4 shadow-[var(--shadow-soft)]"
              >
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                <dd className="mt-2 text-2xl font-black text-foreground">{value}</dd>
                <dt className="text-[11px] font-bold text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </section>

        <section id="propostas" className="scroll-mt-20" aria-labelledby="proposals-heading">
          <div className="mb-4">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Construção coletiva
            </p>
            <h2 id="proposals-heading" className="text-lg font-black text-foreground">
              Propostas em destaque
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Apoie uma ideia e acompanhe cada encaminhamento.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {PROPOSALS.length > 0 ? (
              PROPOSALS.map((proposal) => (
                <ProposalCard key={proposal.id} proposal={proposal} />
              ))
            ) : (
              <div className="rounded-3xl bg-surface p-8 text-center text-sm text-muted">
                Nenhuma proposta demonstrativa disponível agora.
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="consultations-heading">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                Decisão participativa
              </p>
              <h2 id="consultations-heading" className="text-lg font-black text-foreground">
                Consultas abertas
              </h2>
            </div>
            <OriginBadge kind="demo" />
          </div>

          {consultation ? (
            <article className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex flex-wrap gap-2">
                <OriginBadge kind="public_consultation" />
                <OriginBadge kind="demo" />
              </div>
              <h3 className="mt-4 text-base font-black leading-snug text-foreground">
                {consultation.question}
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-amber-950">
                <span className="flex items-center gap-1.5">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Até {formatParticipationDate(consultation.deadline)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {consultation.participantCount} participantes
                </span>
              </div>
              <ul className="mt-4 grid gap-2 text-xs text-slate-700">
                {consultation.options.map((option) => (
                  <li key={option.id} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    {option.label}
                  </li>
                ))}
              </ul>
              <Link
                href="/participar/consultas"
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-amber-900 px-4 text-sm font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-900 focus-visible:ring-offset-2"
              >
                Participar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ) : (
            <div className="rounded-3xl bg-surface p-8 text-center text-sm text-muted">
              Nenhuma consulta aberta no MVP.
            </div>
          )}
        </section>

        <section aria-labelledby="responses-heading">
          <div className="mb-4">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Transparência
            </p>
            <h2 id="responses-heading" className="text-lg font-black text-foreground">
              Últimas respostas institucionais
            </h2>
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {answeredProposals.map((proposal) => (
              <article
                key={proposal.id}
                className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <OriginBadge kind="management" />
                  <OriginBadge kind="demo" />
                  <StatusBadge status={proposal.status} />
                </div>
                <h3 className="mt-3 text-sm font-black text-foreground">
                  {proposal.title}
                </h3>
                <p className="mt-1 text-[11px] font-bold text-muted">
                  {proposal.officialResponse?.responsibleUnit} · Atualização em{" "}
                  {proposal.officialResponse &&
                    formatParticipationDate(proposal.officialResponse.date)}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {proposal.officialResponse?.summary}
                </p>
                <Link
                  href={`/participar/propostas/${proposal.id}`}
                  className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Acompanhar histórico
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section
          className="rounded-[2rem] bg-slate-900 p-5 text-white"
          aria-labelledby="listening-heading"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <HeartHandshake className="h-5 w-5 text-violet-200" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300">
                Painel demonstrativo
              </p>
              <h2 id="listening-heading" className="text-lg font-black">
                A Universidade está ouvindo
              </h2>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {panelMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white/8 p-3">
                <dd className="text-xl font-black">{metric.value}</dd>
                <dt className="text-[10px] font-bold leading-snug text-slate-300">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
          <div className="mt-3 grid gap-3 rounded-2xl bg-white/8 p-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                Tempo médio simulado
              </p>
              <p className="mt-1 text-sm font-black">
                {PARTICIPATION_METRICS.averageResponseDays} dias
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                Categorias frequentes
              </p>
              <p className="mt-1 text-xs font-bold">Infraestrutura · Comunicação</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="jorge-roles-heading">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light">
              <Bot className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                O assistente fofinho da galera da UnDF
              </p>
              <h2 id="jorge-roles-heading" className="text-lg font-black text-foreground">
                Jorge ajuda em três momentos
              </h2>
            </div>
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
            {jorgeRoles.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="flex items-start gap-3 rounded-3xl bg-surface p-4 shadow-[var(--shadow-soft)]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary-light">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-foreground">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-900 text-white">
              <span className="text-xs font-black">16</span>
            </div>
            <div>
              <h2 className="flex items-center gap-1.5 text-sm font-black text-blue-950">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Contribuição para o ODS 16
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-blue-900">
                O Conecta UnDF fortalece a participação, o acesso à informação, a
                transparência e a responsabilização dentro da Universidade,
                contribuindo para instituições mais inclusivas, eficazes e
                responsáveis.
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 pb-2 text-[10px] font-bold text-muted">
          <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
          Conecta UnDF · canal participativo demonstrativo do Hub UnDF
        </div>
      </div>
    </div>
  );
}
