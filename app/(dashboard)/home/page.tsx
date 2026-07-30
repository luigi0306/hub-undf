import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Rss,
  Bot,
  GraduationCap,
  Bell,
  BookOpen,
  Calendar,
  TrendingUp,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Início",
  description: "Sua visão geral do Hub UnDF.",
};

const quickAccess = [
  {
    href: "/feed",
    icon: Rss,
    label: "Feed",
    desc: "Novidades da comunidade",
    color: "bg-violet-100 text-primary",
  },
  {
    href: "/assistente",
    icon: Bot,
    label: "Assistente",
    desc: "Tire suas dúvidas",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    href: "/calendario",
    icon: Calendar,
    label: "Calendário",
    desc: "Datas e prazos",
    color: "bg-amber-100 text-amber-700",
  },
  {
    href: "#",
    icon: BookOpen,
    label: "Disciplinas",
    desc: "Grade curricular",
    color: "bg-sky-100 text-sky-700",
  },
];

const highlights = [
  {
    id: "highlight-1",
    icon: Bell,
    title: "Calendário 2026/2 aprovado",
    desc: "Aulas iniciam em 10 de agosto. Confira todas as datas no Portal.",
    time: "há 2h",
    tag: "Comunicado",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    id: "highlight-2",
    icon: TrendingUp,
    title: "Hackathon UnDF 2026",
    desc: "Inscrições abertas! 48h de desenvolvimento com prêmios incríveis.",
    time: "há 2 dias",
    tag: "Iniciativa",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "highlight-3",
    icon: Sparkles,
    title: "Semana de Iniciação Científica",
    desc: "Prazo prorrogado até 30 de julho. Submeta seu trabalho agora.",
    time: "há 1 dia",
    tag: "Comunicado",
    tagColor: "bg-amber-100 text-amber-700",
  },
];

// Eventos de hoje (simulado — vazio para demonstrar o empty state do Jorge)
const todayEvents: string[] = [];

export default function HomePage() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-lg mx-auto px-4 py-6 flex flex-col gap-6">

        {/* ── Greeting ── */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-widest">
              {greeting} 👋
            </p>
            <h1 className="text-xl font-extrabold text-foreground mt-0.5">
              João da Silva
            </h1>
          </div>
          <div className="h-11 w-11 rounded-full bg-primary flex items-center justify-center shadow-[var(--shadow-soft)]">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* ── Status card ── */}
        <div className="rounded-3xl bg-primary p-5 shadow-[var(--shadow-soft)] text-white relative overflow-hidden">
          {/* decorative blobs */}
          <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-4 h-20 w-20 rounded-full bg-white/5" />
          <p className="text-xs font-bold uppercase tracking-widest text-white/70 relative">
            Sua situação acadêmica
          </p>
          <p className="text-2xl font-extrabold mt-1 relative">
            Engenharia de Software
          </p>
          <div className="flex items-center gap-3 mt-3 relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
              Ativo · 5º Período
            </span>
            <span className="text-xs text-white/60 font-semibold">
              UnDF — 2026/1
            </span>
          </div>
        </div>

        {/* ── Agenda de Hoje (com Empty State do Jorge) ── */}
        <div>
          <h2 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">
            Aulas de hoje
          </h2>

          {todayEvents.length === 0 ? (
            /* Empty State — Jorge descansando */
            <div
              id="jorge-empty-state"
              className="rounded-3xl bg-surface p-6 shadow-[var(--shadow-soft)] flex flex-col items-center gap-3 text-center"
            >
              <div className="relative">
                <Image
                  src="/mascote-jorge.png"
                  alt="Jorge descansando"
                  width={72}
                  height={72}
                  className="object-contain opacity-80"
                  style={{ filter: "grayscale(0.15) saturate(0.9)" }}
                />
                {/* ZZZ animado */}
                <span
                  className="absolute -top-2 -right-1 text-base font-black text-violet-300 select-none"
                  style={{ animation: "jorge-zzz 2s ease-in-out infinite" }}
                >
                  z
                </span>
                <span
                  className="absolute -top-5 right-1 text-xs font-black text-violet-200 select-none"
                  style={{ animation: "jorge-zzz 2s ease-in-out infinite 0.4s" }}
                >
                  z
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  Dia livre, Jorge descansando! 😴
                </p>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  Nenhuma aula hoje. Aproveite para revisar o conteúdo!
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {todayEvents.map((ev, i) => (
                <div key={i} className="rounded-3xl bg-surface p-4 shadow-[var(--shadow-soft)]">
                  <p className="text-sm font-bold text-foreground">{ev}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Quick access ── */}
        <div>
          <h2 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">
            Acesso rápido
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {quickAccess.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                id={`quick-${item.label.toLowerCase()}`}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className={`h-14 w-14 rounded-2xl ${item.color} flex items-center justify-center shadow-[var(--shadow-soft)] group-hover:-translate-y-0.5 group-hover:shadow-[0_12px_20px_-8px_rgba(0,0,0,0.1)] transition-all duration-200`}
                >
                  <item.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <span className="text-[10px] font-bold text-foreground text-center leading-tight">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Highlights ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-muted uppercase tracking-widest">
              Destaques do campus
            </h2>
            <Link
              href="/feed"
              id="home-ver-mais-feed"
              className="text-[10px] font-bold text-primary hover:opacity-75 transition-opacity"
            >
              Ver todos
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {highlights.map((h) => (
              <div
                key={h.id}
                id={h.id}
                className="rounded-3xl bg-surface p-4 shadow-[var(--shadow-soft)] flex items-start gap-3 hover:-translate-y-0.5 hover:shadow-[0_12px_25px_-8px_rgba(91,33,182,0.08)] transition-all duration-200"
              >
                <div className="shrink-0 h-9 w-9 rounded-2xl bg-primary-light flex items-center justify-center">
                  <h.icon className="h-4 w-4 text-primary" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-sm font-bold text-foreground truncate">
                      {h.title}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold ${h.tagColor}`}
                    >
                      {h.tag}
                    </span>
                  </div>
                  <p className="text-xs text-muted leading-relaxed line-clamp-2">
                    {h.desc}
                  </p>
                  <p className="text-[10px] text-muted/60 font-semibold mt-1">
                    {h.time}
                  </p>
                </div>
                <ChevronRight className="shrink-0 h-4 w-4 text-muted/40 mt-0.5" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Uni assistant prompt ── */}
        <Link
          href="/assistente"
          id="home-assistente-banner"
          className="rounded-3xl bg-primary-light p-4 flex items-center gap-4 shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:shadow-[0_12px_25px_-8px_rgba(91,33,182,0.12)] transition-all duration-200"
        >
          <div className="h-11 w-11 rounded-full overflow-hidden bg-white flex items-center justify-center shrink-0 shadow-[var(--shadow-soft)]">
            <Image
              src="/mascote-jorge.png"
              alt="Jorge"
              width={44}
              height={44}
              className="object-cover scale-110"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold text-primary">
              Pergunte ao Jorge
            </p>
            <p className="text-xs text-primary/70 mt-0.5">
              Dúvidas sobre regulamentos, prazos e procedimentos da UnDF.
            </p>
          </div>
          <ChevronRight className="shrink-0 h-4 w-4 text-primary/40" />
        </Link>

      </div>
    </div>
  );
}
