"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Gavel,
  ClipboardList,
  Download,
  Bot,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import {
  DOCUMENTOS_INSTITUCIONAIS,
  CATEGORIAS_FILTROS,
} from "@/lib/instituicao-data";
import type { DocumentoCategoria } from "@/lib/instituicao-data";
import { cn } from "@/lib/utils";

// ─── Ícone e cores por categoria ─────────────────────────────────────────────

const categoriaConfig: Record<
  DocumentoCategoria,
  {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bg: string;
    border: string;
  }
> = {
  edital: {
    icon: FileText,
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  resolucao: {
    icon: Gavel,
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  formulario: {
    icon: ClipboardList,
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-200",
  },
};

const categoriaLabels: Record<DocumentoCategoria, string> = {
  edital: "Edital",
  resolucao: "Resolução",
  formulario: "Formulário",
};

// ─── Card de documento ────────────────────────────────────────────────────────

function DocumentoCard({
  doc,
  onAskJorge,
}: {
  doc: (typeof DOCUMENTOS_INSTITUCIONAIS)[number];
  onAskJorge: () => void;
}) {
  const config = categoriaConfig[doc.categoria];
  const CatIcon = config.icon;

  return (
    <div
      id={`doc-${doc.id}`}
      className="rounded-3xl bg-surface shadow-[var(--shadow-soft)] p-5 hover:shadow-[0_20px_40px_-10px_rgba(91,33,182,0.1)] hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={cn(
            "h-10 w-10 rounded-2xl flex items-center justify-center shrink-0",
            config.bg,
          )}
        >
          <CatIcon className={cn("h-5 w-5", config.color)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold",
                config.bg,
                config.color,
                config.border,
              )}
            >
              {categoriaLabels[doc.categoria]}
            </span>
            <span className="text-[10px] font-semibold text-muted">
              {doc.numero}
            </span>
          </div>
          <h3 className="text-sm font-extrabold text-foreground leading-snug">
            {doc.titulo}
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Publicado em {doc.data}
          </p>
        </div>
      </div>

      {/* Resumo */}
      <p className="text-xs text-foreground/70 leading-relaxed mb-4">
        {doc.resumo}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <a
          href={doc.pdfUrl ?? "#"}
          id={`doc-pdf-${doc.id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visualizar PDF de ${doc.titulo}`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl border border-border py-2 text-xs font-bold text-muted hover:border-primary hover:text-primary transition-all"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Visualizar PDF
        </a>

        <a
          href={doc.pdfUrl ?? "#"}
          id={`doc-download-${doc.id}`}
          aria-label={`Baixar ${doc.titulo}`}
          className="flex items-center justify-center h-9 w-9 rounded-2xl border border-border text-muted hover:border-primary hover:text-primary transition-all"
        >
          <Download className="h-4 w-4" />
        </a>

        <button
          id={`doc-jorge-${doc.id}`}
          onClick={onAskJorge}
          aria-label={`Perguntar ao Jorge sobre ${doc.titulo}`}
          className="flex items-center gap-1.5 rounded-2xl bg-primary-light px-3 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all"
        >
          <Bot className="h-3.5 w-3.5" />
          Perguntar ao Jorge
        </button>
      </div>
    </div>
  );
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function InstituicaoPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("todos");

  const filtered =
    activeFilter === "todos"
      ? DOCUMENTOS_INSTITUCIONAIS
      : DOCUMENTOS_INSTITUCIONAIS.filter((d) => d.categoria === activeFilter);

  function handleAskJorge(doc: (typeof DOCUMENTOS_INSTITUCIONAIS)[number]) {
    const ctx = encodeURIComponent(
      `${doc.titulo} (${doc.numero}): ${doc.conteudoCompleto}`.substring(0, 600),
    );
    router.push(`/assistente?context=${ctx}`);
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-2xl bg-primary flex items-center justify-center shrink-0">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-foreground">
              Documentos Institucionais
            </h2>
            <p className="text-xs text-muted">
              Editais, resoluções e formulários da UnDF
            </p>
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
          {CATEGORIAS_FILTROS.map(({ key, label }) => (
            <button
              key={key}
              id={`inst-filter-${key}`}
              onClick={() => setActiveFilter(key)}
              className={cn(
                "shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border-none transition-all shadow-[var(--shadow-soft)]",
                activeFilter === key
                  ? "bg-primary text-white scale-105"
                  : "bg-surface text-muted hover:bg-primary-light hover:text-primary",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-xs text-muted font-semibold mb-4">
          {filtered.length} documento{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Documents grid */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((doc) => (
            <DocumentoCard
              key={doc.id}
              doc={doc}
              onAskJorge={() => handleAskJorge(doc)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
