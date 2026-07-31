"use client";

import { useState, useSyncExternalStore } from "react";
import { BarChart3, CheckCircle2, Users, Vote } from "lucide-react";
import type { PublicConsultation } from "@/lib/participacao-data";
import { cn } from "@/lib/utils";

const SESSION_EVENT = "voz-undf-consultation-change";

function subscribeToConsultation(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

function useSavedVote(consultationId: string) {
  const key = `voz-undf:consultation:${consultationId}`;

  return useSyncExternalStore(
    subscribeToConsultation,
    () => window.sessionStorage.getItem(key),
    () => null,
  );
}

export function ConsultationVoting({
  consultation,
}: {
  consultation?: PublicConsultation;
}) {
  const [selection, setSelection] = useState("");
  const savedVote = useSavedVote(consultation?.id ?? "empty");

  if (!consultation) {
    return (
      <div className="rounded-3xl bg-surface p-8 text-center shadow-[var(--shadow-soft)]">
        <Vote className="mx-auto h-8 w-8 text-muted" aria-hidden="true" />
        <h2 className="mt-3 text-base font-black text-foreground">
          Nenhuma consulta aberta
        </h2>
        <p className="mt-1 text-sm text-muted">
          Novas consultas demonstrativas aparecerão aqui.
        </p>
      </div>
    );
  }

  const hasVoted = savedVote !== null;
  const consultationId = consultation.id;
  const participantTotal = consultation.participantCount + (hasVoted ? 1 : 0);

  function confirmVote() {
    if (!selection || hasVoted) return;
    window.sessionStorage.setItem(
      `voz-undf:consultation:${consultationId}`,
      selection,
    );
    window.dispatchEvent(new Event(SESSION_EVENT));
  }

  return (
    <div className="space-y-5">
      {!hasVoted ? (
        <fieldset className="space-y-3">
          <legend className="mb-3 text-sm font-extrabold text-foreground">
            Selecione uma opção
          </legend>
          {consultation.options.map((option) => (
            <label
              key={option.id}
              className={cn(
                "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-surface px-4 py-3 text-sm font-bold transition-colors",
                selection === option.id
                  ? "border-primary bg-primary-light/60 text-primary"
                  : "border-border text-foreground hover:border-violet-300",
              )}
            >
              <input
                type="radio"
                name="consultation-option"
                value={option.id}
                checked={selection === option.id}
                onChange={(event) => setSelection(event.target.value)}
                className="h-4 w-4 accent-violet-700"
              />
              {option.label}
            </label>
          ))}

          <button
            type="button"
            onClick={confirmVote}
            disabled={!selection}
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-extrabold text-white transition-colors hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Vote className="h-4 w-4" aria-hidden="true" />
            Confirmar voto demonstrativo
          </button>
        </fieldset>
      ) : (
        <div
          className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-950"
          role="status"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-extrabold">Voto registrado nesta demonstração.</p>
            <p className="mt-1 text-xs leading-relaxed">
              Esta consulta usa apenas o armazenamento da sua sessão e não envia
              dados à Universidade.
            </p>
          </div>
        </div>
      )}

      {hasVoted && (
        <section aria-labelledby="partial-results-heading">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2
              id="partial-results-heading"
              className="flex items-center gap-2 text-sm font-black text-foreground"
            >
              <BarChart3 className="h-4 w-4 text-primary" aria-hidden="true" />
              Resultado parcial demonstrativo
            </h2>
            <span className="flex items-center gap-1 text-xs font-bold text-muted">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {participantTotal}
            </span>
          </div>

          <div className="space-y-4">
            {consultation.options.map((option) => {
              const votes = option.voteCount + (savedVote === option.id ? 1 : 0);
              const percentage = Math.round((votes / participantTotal) * 100);

              return (
                <div key={option.id}>
                  <div className="mb-1.5 flex items-start justify-between gap-3 text-xs">
                    <span className="font-bold text-foreground">
                      {option.label}
                      {savedVote === option.id && (
                        <span className="ml-1 text-primary">· sua escolha</span>
                      )}
                    </span>
                    <span className="shrink-0 font-black text-primary">
                      {percentage}%
                    </span>
                  </div>
                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label={`${option.label}: ${percentage}%`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
                  >
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-extrabold text-foreground">
              Síntese demonstrativa do Jorge
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {consultation.summary}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
