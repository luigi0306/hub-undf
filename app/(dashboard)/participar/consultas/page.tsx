import Link from "next/link";
import { ArrowLeft, CalendarClock, Megaphone, Users } from "lucide-react";
import { PUBLIC_CONSULTATIONS } from "@/lib/participacao-data";
import { ConsultationVoting } from "@/components/participacao/ConsultationVoting";
import {
  DemoNotice,
  formatParticipationDate,
  OriginBadge,
} from "@/components/participacao/ParticipationUi";

export default function ConsultasPage() {
  const consultation = PUBLIC_CONSULTATIONS[0];

  return (
    <div className="flex-1 overflow-y-auto bg-mesh">
      <div className="mx-auto w-full max-w-4xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <Link
          href="/participar"
          className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar ao Conecta UnDF
        </Link>

        <header className="mb-5 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-900 text-white">
            <Megaphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Escuta ativa
            </p>
            <h1 className="text-xl font-black text-foreground">Consultas públicas</h1>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Escolha uma opção e veja o resultado parcial do MVP.
            </p>
          </div>
        </header>

        <DemoNotice className="mb-5" />

        {consultation && (
          <section className="mb-5 rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
            <div className="flex flex-wrap gap-2">
              <OriginBadge kind="public_consultation" />
              <OriginBadge kind="demo" />
            </div>
            <h2 className="mt-4 text-lg font-black leading-snug text-foreground">
              {consultation.question}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {consultation.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-muted">
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Prazo: {formatParticipationDate(consultation.deadline)}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {consultation.participantCount} participantes demonstrativos
              </span>
            </div>
            <p className="mt-3 text-xs font-bold text-slate-600">
              Unidade responsável: {consultation.responsibleUnit}
            </p>
          </section>
        )}

        <section className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
          <ConsultationVoting consultation={consultation} />
        </section>
      </div>
    </div>
  );
}
