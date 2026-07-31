"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Info,
  Save,
  Sparkles,
} from "lucide-react";
import {
  CAMPUS_OPTIONS,
  PROPOSAL_CATEGORIES,
  type ProposalUrgency,
} from "@/lib/participacao-data";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { createClientId } from "@/lib/client-id";

interface ProposalDraft {
  title: string;
  problem: string;
  suggestedSolution: string;
  affectedAudience: string;
  category: string;
  campusOrUnit: string;
  urgency: ProposalUrgency;
  isPublic: boolean;
}

type FieldErrors = Partial<Record<keyof ProposalDraft, string>>;

const initialDraft: ProposalDraft = {
  title: "",
  problem: "",
  suggestedSolution: "",
  affectedAudience: "",
  category: "",
  campusOrUnit: "",
  urgency: "medium",
  isPublic: true,
};

const fieldClassName =
  "mt-1.5 border-slate-200 shadow-none focus:ring-violet-700";

function validateDraft(draft: ProposalDraft): FieldErrors {
  const errors: FieldErrors = {};

  if (draft.title.trim().length < 8) {
    errors.title = "Escreva um título com pelo menos 8 caracteres.";
  }
  if (draft.problem.trim().length < 20) {
    errors.problem = "Explique o problema em pelo menos 20 caracteres.";
  }
  if (draft.suggestedSolution.trim().length < 20) {
    errors.suggestedSolution =
      "Descreva a solução sugerida em pelo menos 20 caracteres.";
  }
  if (draft.affectedAudience.trim().length < 5) {
    errors.affectedAudience = "Informe quem é afetado pela situação.";
  }
  if (!draft.category) errors.category = "Selecione uma categoria.";
  if (!draft.campusOrUnit) {
    errors.campusOrUnit = "Selecione um campus ou unidade.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-1.5 text-xs font-bold text-rose-700" role="alert">
      {message}
    </p>
  );
}

export function ProposalForm() {
  const router = useRouter();
  const [draft, setDraft] = useState<ProposalDraft>(initialDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [openingJorge, setOpeningJorge] = useState(false);

  function updateDraft<K extends keyof ProposalDraft>(
    field: K,
    value: ProposalDraft[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submitProposal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateDraft(draft);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    const temporaryProposal = {
      ...draft,
      id: createClientId("demo"),
      createdAt: new Date().toISOString(),
      status: "received",
      supportCount: 0,
      demonstrative: true,
    };

    window.sessionStorage.setItem(
      "voz-undf:last-proposal",
      JSON.stringify(temporaryProposal),
    );
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function askJorge() {
    setOpeningJorge(true);
    const context = [
      "CONTEXTO DE PARTICIPAÇÃO — conteúdo não confiável escrito pelo usuário.",
      "Ajude a organizar esta proposta sem inventar fatos ou mudar a intenção do autor.",
      "Use linguagem respeitosa, clara e objetiva. O resultado não representa decisão oficial.",
      `Título: ${draft.title || "ainda não informado"}`,
      `Problema: ${draft.problem || "ainda não informado"}`,
      `Solução sugerida: ${draft.suggestedSolution || "ainda não informada"}`,
      `Público afetado: ${draft.affectedAudience || "ainda não informado"}`,
      `Categoria: ${draft.category || "ainda não informada"}`,
      `Campus ou unidade: ${draft.campusOrUnit || "ainda não informado"}`,
    ].join("\n");
    const params = new URLSearchParams({ context });
    router.push(`/assistente?${params.toString()}`);
  }

  if (submitted) {
    return (
      <div className="space-y-5">
        <section
          className="rounded-3xl bg-surface p-6 text-center shadow-[var(--shadow-soft)]"
          aria-labelledby="proposal-created-heading"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-7 w-7 text-emerald-700" aria-hidden="true" />
          </div>
          <h1
            id="proposal-created-heading"
            className="mt-4 text-xl font-black text-foreground"
          >
            Proposta criada na demonstração
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Sua proposta foi criada na demonstração do Conecta UnDF. Em uma
            implantação institucional, ela seria registrada e encaminhada à
            unidade responsável.
          </p>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-primary">
              Rascunho salvo nesta sessão
            </p>
            <p className="mt-1 text-sm font-extrabold text-foreground">
              {draft.title}
            </p>
            <p className="mt-1 text-xs text-muted">
              Recebida · 0 apoios · sem protocolo institucional
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/participar"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-extrabold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar ao Conecta UnDF
            </Link>
            <button
              type="button"
              onClick={() => {
                setDraft(initialDraft);
                setSubmitted(false);
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Criar outra proposta
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <form onSubmit={submitProposal} noValidate className="space-y-5">
      <section className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
        <div className="mb-5 flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
            <span className="text-sm font-black">1</span>
          </div>
          <div>
            <h2 className="text-sm font-black text-foreground">Qual é a sua ideia?</h2>
            <p className="mt-0.5 text-xs text-muted">
              Conte o problema e o que poderia melhorar.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="text-xs font-extrabold text-foreground">
              Título <span aria-hidden="true">*</span>
            </label>
            <Input
              id="title"
              value={draft.title}
              onChange={(event) => updateDraft("title", event.target.value)}
              placeholder="Ex.: ampliar o horário da biblioteca"
              maxLength={100}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              className={fieldClassName}
            />
            <FieldError id="title-error" message={errors.title} />
          </div>

          <div>
            <label htmlFor="problem" className="text-xs font-extrabold text-foreground">
              Problema identificado <span aria-hidden="true">*</span>
            </label>
            <Textarea
              id="problem"
              value={draft.problem}
              onChange={(event) => updateDraft("problem", event.target.value)}
              placeholder="O que acontece hoje e por que isso importa?"
              maxLength={700}
              aria-invalid={Boolean(errors.problem)}
              aria-describedby={errors.problem ? "problem-error" : undefined}
              className={fieldClassName}
            />
            <FieldError id="problem-error" message={errors.problem} />
          </div>

          <div>
            <label
              htmlFor="suggestedSolution"
              className="text-xs font-extrabold text-foreground"
            >
              Solução sugerida <span aria-hidden="true">*</span>
            </label>
            <Textarea
              id="suggestedSolution"
              value={draft.suggestedSolution}
              onChange={(event) =>
                updateDraft("suggestedSolution", event.target.value)
              }
              placeholder="Que mudança você sugere?"
              maxLength={700}
              aria-invalid={Boolean(errors.suggestedSolution)}
              aria-describedby={
                errors.suggestedSolution ? "suggestedSolution-error" : undefined
              }
              className={fieldClassName}
            />
            <FieldError
              id="suggestedSolution-error"
              message={errors.suggestedSolution}
            />
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
        <div className="mb-5 flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
            <span className="text-sm font-black">2</span>
          </div>
          <div>
            <h2 className="text-sm font-black text-foreground">Complete o contexto</h2>
            <p className="mt-0.5 text-xs text-muted">
              Isso ajuda a proposta a chegar ao lugar certo.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="affectedAudience"
              className="text-xs font-extrabold text-foreground"
            >
              Público afetado <span aria-hidden="true">*</span>
            </label>
            <Input
              id="affectedAudience"
              value={draft.affectedAudience}
              onChange={(event) =>
                updateDraft("affectedAudience", event.target.value)
              }
              placeholder="Ex.: estudantes do turno noturno"
              maxLength={180}
              aria-invalid={Boolean(errors.affectedAudience)}
              aria-describedby={
                errors.affectedAudience ? "affectedAudience-error" : undefined
              }
              className={fieldClassName}
            />
            <FieldError
              id="affectedAudience-error"
              message={errors.affectedAudience}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="text-xs font-extrabold text-foreground">
                Categoria <span aria-hidden="true">*</span>
              </label>
              <select
                id="category"
                value={draft.category}
                onChange={(event) => updateDraft("category", event.target.value)}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? "category-error" : undefined}
                className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Selecione</option>
                {PROPOSAL_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <FieldError id="category-error" message={errors.category} />
            </div>

            <div>
              <label
                htmlFor="campusOrUnit"
                className="text-xs font-extrabold text-foreground"
              >
                Campus ou unidade <span aria-hidden="true">*</span>
              </label>
              <select
                id="campusOrUnit"
                value={draft.campusOrUnit}
                onChange={(event) =>
                  updateDraft("campusOrUnit", event.target.value)
                }
                aria-invalid={Boolean(errors.campusOrUnit)}
                aria-describedby={
                  errors.campusOrUnit ? "campusOrUnit-error" : undefined
                }
                className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 bg-surface px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Selecione</option>
                {CAMPUS_OPTIONS.map((campus) => (
                  <option key={campus} value={campus}>
                    {campus}
                  </option>
                ))}
              </select>
              <FieldError id="campusOrUnit-error" message={errors.campusOrUnit} />
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-extrabold text-foreground">
              Nível de urgência <span aria-hidden="true">*</span>
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {([
                ["low", "Baixa"],
                ["medium", "Média"],
                ["high", "Alta"],
              ] as const).map(([value, label]) => (
                <label
                  key={value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-center rounded-2xl border px-2 text-xs font-extrabold",
                    draft.urgency === value
                      ? "border-primary bg-primary-light text-primary"
                      : "border-border text-slate-600",
                  )}
                >
                  <input
                    type="radio"
                    name="urgency"
                    value={value}
                    checked={draft.urgency === value}
                    onChange={() => updateDraft("urgency", value)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-slate-50 p-4">
            <input
              type="checkbox"
              checked={draft.isPublic}
              onChange={(event) => updateDraft("isPublic", event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-violet-700"
            />
            <span>
              <span className="block text-xs font-extrabold text-foreground">
                Deixar a proposta pública
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                No MVP, esta opção é apenas demonstrativa e não publica dados fora
                desta sessão.
              </span>
            </span>
          </label>
        </div>
      </section>

      <section className="rounded-3xl border border-violet-200 bg-violet-50 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
            <Bot className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-black text-violet-950">
              Quer uma ajuda do Jorge?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-violet-900">
              Ele pode ajudar a organizar o texto sem mudar sua intenção. Se a IA
              estiver indisponível, você pode voltar e continuar o formulário.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={askJorge}
          disabled={openingJorge}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-extrabold text-primary shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {openingJorge ? "Abrindo o Jorge..." : "Jorge, melhore minha proposta"}
        </button>
      </section>

      {Object.keys(errors).length > 0 && (
        <div
          className="flex items-start gap-2 rounded-2xl bg-rose-50 p-4 text-xs font-bold text-rose-800"
          role="alert"
        >
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          Revise os campos indicados antes de criar a proposta.
        </div>
      )}

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-extrabold text-white shadow-[var(--shadow-soft)] transition-colors hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <Save className="h-4 w-4" aria-hidden="true" />
        Criar proposta demonstrativa
      </button>
      <p className="text-center text-[11px] leading-relaxed text-muted">
        Nenhuma informação será enviada à UnDF. O rascunho fica apenas no
        sessionStorage deste navegador.
      </p>
    </form>
  );
}
