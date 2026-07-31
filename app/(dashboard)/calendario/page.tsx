import type { Metadata } from "next";
import { Calendar as CalendarIcon, MapPin, Clock, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Calendário",
  description: "Datas e prazos importantes da UnDF.",
};

const events = [
  {
    month: "Agosto 2026",
    items: [
      {
        id: "ev-1",
        day: "10",
        weekday: "Segunda",
        title: "Início do Semestre 2026/2",
        type: "Acadêmico",
        typeColor: "bg-emerald-100 text-emerald-700",
        time: "08:00 - 22:00",
        location: "Todos os Campi",
      },
      {
        id: "ev-2",
        day: "15",
        weekday: "Sábado",
        title: "Fim do prazo para trancamento",
        type: "Prazo",
        typeColor: "bg-amber-100 text-amber-700",
        time: "Até as 23:59",
        location: "Portal do Aluno",
      },
    ],
  },
  {
    month: "Setembro 2026",
    items: [
      {
        id: "ev-3",
        day: "07",
        weekday: "Segunda",
        title: "Independência do Brasil",
        type: "Feriado",
        typeColor: "bg-rose-100 text-rose-700",
        time: "O dia todo",
        location: "-",
      },
      {
        id: "ev-4",
        day: "15",
        weekday: "Terça",
        title: "Início das Avaliações N1",
        type: "Avaliação",
        typeColor: "bg-violet-100 text-primary",
        time: "Conforme horário da turma",
        location: "Presencial",
      },
    ],
  },
];

export default function CalendarioPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        
        {/* Cabeçalho */}
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center shadow-[var(--shadow-soft)] shrink-0">
            <CalendarIcon className="h-6 w-6 text-amber-700" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">
              Calendário Acadêmico
            </h1>
            <p className="text-xs text-muted mt-0.5">
              Fique por dentro das datas e prazos da UnDF
            </p>
          </div>
        </div>

        {/* Lista de Eventos */}
        <div className="mt-2 grid gap-8 lg:grid-cols-2">
          {events.map((monthGroup) => (
            <div key={monthGroup.month}>
              <h2 className="text-xs font-bold text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="h-px bg-border flex-1" />
                {monthGroup.month}
                <span className="h-px bg-border flex-1" />
              </h2>

              <div className="flex flex-col gap-4">
                {monthGroup.items.map((event) => (
                  <div
                    key={event.id}
                    className="flex gap-4 group"
                  >
                    {/* Data (Esquerda) */}
                    <div className="flex flex-col items-center min-w-[3.5rem] pt-1">
                      <span className="text-xs font-bold text-muted uppercase tracking-wider">
                        {event.weekday.slice(0, 3)}
                      </span>
                      <span className="text-2xl font-black text-foreground -mt-1 group-hover:text-primary transition-colors">
                        {event.day}
                      </span>
                    </div>

                    {/* Card do Evento (Direita) */}
                    <div className="flex-1 rounded-3xl bg-surface p-4 shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:shadow-[0_12px_25px_-8px_rgba(91,33,182,0.08)] transition-all duration-200 border border-transparent hover:border-primary-light">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-bold text-foreground leading-tight">
                          {event.title}
                        </h3>
                        <span
                          className={`shrink-0 inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${event.typeColor}`}
                        >
                          {event.type}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 mt-3">
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
                          <Clock className="h-3.5 w-3.5 opacity-70" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
                          <MapPin className="h-3.5 w-3.5 opacity-70" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Aviso de Sincronização */}
        <div className="mt-4 rounded-3xl bg-blue-50/50 border border-blue-100 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-xs font-medium text-blue-800 leading-relaxed">
            As datas estão sujeitas a alterações de acordo com resoluções do Conselho Universitário (CONSUN).
          </p>
        </div>

      </div>
    </div>
  );
}
