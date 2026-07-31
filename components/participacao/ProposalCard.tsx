import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, Heart, MapPin } from "lucide-react";
import type { Proposal } from "@/lib/participacao-data";
import {
  formatParticipationDate,
  OriginBadge,
  StatusBadge,
} from "@/components/participacao/ParticipationUi";
import { SupportButton } from "@/components/participacao/SupportButton";

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  return (
    <article className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <OriginBadge kind="academic_community" />
        <OriginBadge kind="demo" />
        <StatusBadge status={proposal.status} />
      </div>

      <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-primary">
        {proposal.category}
      </p>
      <h3 className="text-base font-black leading-snug text-foreground">
        {proposal.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {proposal.summary}
      </p>

      <dl className="mt-4 grid gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <dt className="sr-only">Campus ou unidade</dt>
          <dd>{proposal.campusOrUnit}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <dt className="sr-only">Unidade responsável</dt>
          <dd>{proposal.responsibleUnit}</dd>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <dt className="sr-only">Data de criação</dt>
          <dd>{formatParticipationDate(proposal.createdAt)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <dt className="sr-only">Apoios</dt>
          <dd>{proposal.supportCount} apoios demonstrativos</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <Link
          href={`/participar/propostas/${proposal.id}`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-1 text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Ver proposta
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <SupportButton
          proposalId={proposal.id}
          baseCount={proposal.supportCount}
          compact
        />
      </div>
    </article>
  );
}
