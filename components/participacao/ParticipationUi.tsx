import {
  BadgeCheck,
  Building2,
  CircleDot,
  FlaskConical,
  Landmark,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { ProposalStatus, ProposalUrgency } from "@/lib/participacao-data";
import { cn } from "@/lib/utils";

export type OriginKind =
  | "official"
  | "academic_unit"
  | "management"
  | "institutional_project"
  | "academic_community"
  | "public_consultation"
  | "demo";

const originConfig = {
  official: {
    label: "Oficial UnDF",
    icon: BadgeCheck,
    className: "border-blue-200 bg-blue-50 text-blue-800",
  },
  academic_unit: {
    label: "Unidade acadêmica",
    icon: Building2,
    className: "border-cyan-200 bg-cyan-50 text-cyan-800",
  },
  management: {
    label: "Gestão",
    icon: Landmark,
    className: "border-violet-200 bg-violet-50 text-violet-800",
  },
  institutional_project: {
    label: "Projeto institucional",
    icon: FlaskConical,
    className: "border-indigo-200 bg-indigo-50 text-indigo-800",
  },
  academic_community: {
    label: "Comunidade acadêmica",
    icon: Users,
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  public_consultation: {
    label: "Consulta pública",
    icon: Megaphone,
    className: "border-amber-200 bg-amber-50 text-amber-900",
  },
  demo: {
    label: "Conteúdo demonstrativo",
    icon: Sparkles,
    className: "border-slate-200 bg-slate-100 text-slate-700",
  },
} satisfies Record<
  OriginKind,
  {
    label: string;
    icon: typeof BadgeCheck;
    className: string;
  }
>;

const statusConfig: Record<
  ProposalStatus,
  { label: string; className: string }
> = {
  received: { label: "Recebida", className: "bg-slate-100 text-slate-700" },
  awaiting_support: {
    label: "Recebendo apoios",
    className: "bg-amber-50 text-amber-800",
  },
  under_review: {
    label: "Em análise",
    className: "bg-blue-50 text-blue-800",
  },
  forwarded: {
    label: "Encaminhada",
    className: "bg-indigo-50 text-indigo-800",
  },
  public_consultation: {
    label: "Em consulta pública",
    className: "bg-fuchsia-50 text-fuchsia-800",
  },
  approved: {
    label: "Aprovada",
    className: "bg-emerald-50 text-emerald-800",
  },
  in_progress: {
    label: "Em implementação",
    className: "bg-teal-50 text-teal-800",
  },
  completed: {
    label: "Concluída",
    className: "bg-green-50 text-green-800",
  },
  rejected: {
    label: "Não aprovada",
    className: "bg-rose-50 text-rose-800",
  },
};

const urgencyConfig: Record<
  ProposalUrgency,
  { label: string; className: string }
> = {
  low: { label: "Baixa", className: "text-slate-700" },
  medium: { label: "Média", className: "text-amber-800" },
  high: { label: "Alta", className: "text-rose-700" },
};

export function OriginBadge({ kind }: { kind: OriginKind }) {
  const config = originConfig[kind];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-extrabold leading-none",
        config.className,
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {config.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: ProposalStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold",
        config.className,
      )}
    >
      <CircleDot className="h-3 w-3" aria-hidden="true" />
      {config.label}
    </span>
  );
}

export function UrgencyLabel({ urgency }: { urgency: ProposalUrgency }) {
  const config = urgencyConfig[urgency];
  return <span className={cn("font-extrabold", config.className)}>{config.label}</span>;
}

export function DemoNotice({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-3 text-xs leading-relaxed text-violet-950",
        className,
      )}
      role="note"
    >
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        <strong>MVP demonstrativo.</strong> Os dados desta área são simulados e
        não representam decisões, protocolos ou consultas oficiais da UnDF.
      </p>
    </div>
  );
}

export function formatParticipationDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${date}T12:00:00Z`))
    .replace(" de ", " ")
    .replace(" de ", " ");
}
