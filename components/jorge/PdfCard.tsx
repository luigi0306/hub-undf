"use client";

import { useState } from "react";
import { Download, CheckCircle, AlertTriangle } from "lucide-react";

// ─── Tipos ────────────────────────────────────────────────────────────────────

export type TipoDocumento =
  | "comprovante_matricula"
  | "passe_livre"
  | "historico"
  | "declaracao";

export interface PdfCardProps {
  tipoDocumento: TipoDocumento;
  nomeAluno: string;
  matricula: string;
  curso: string;
  periodo: string;
  dataEmissao: string;
  validade: string;
}

// ─── Config por tipo ──────────────────────────────────────────────────────────

const docConfig: Record<
  TipoDocumento,
  { titulo: string; subtitulo: string; icon: string }
> = {
  comprovante_matricula: {
    titulo: "Comprovante de Matrícula",
    subtitulo: "2026/2",
    icon: "📋",
  },
  passe_livre: {
    titulo: "Passe Livre Estudantil",
    subtitulo: "Transporte Público — DF",
    icon: "🚌",
  },
  historico: {
    titulo: "Histórico Escolar",
    subtitulo: "Parcial — até 2026/1",
    icon: "📚",
  },
  declaracao: {
    titulo: "Declaração de Vínculo",
    subtitulo: "Universidade do Distrito Federal",
    icon: "🏛️",
  },
};

// ─── Componente ───────────────────────────────────────────────────────────────

export function PdfCard({
  tipoDocumento,
  nomeAluno,
  matricula,
  curso,
  periodo,
  dataEmissao,
  validade,
}: PdfCardProps) {
  const [downloaded, setDownloaded] = useState(false);
  const config = docConfig[tipoDocumento];

  function handleDownload() {
    setDownloaded(true);
    // Reset visual feedback after 3s
    setTimeout(() => setDownloaded(false), 3000);
  }

  return (
    <div
      id={`pdf-card-${tipoDocumento}`}
      className="w-full max-w-[340px] rounded-3xl border-2 border-primary-light bg-surface shadow-[0_20px_40px_-10px_rgba(91,33,182,0.15)] overflow-hidden sm:max-w-md"
    >
      {/* Header */}
      <div className="bg-primary px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{config.icon}</span>
          <div>
            <p className="text-white font-extrabold text-sm leading-tight">
              {config.titulo}
            </p>
            <p className="text-white/70 text-[11px] font-semibold">
              {config.subtitulo}
            </p>
          </div>
        </div>
      </div>

      {/* Seal */}
      <div className="flex items-center gap-2 px-5 py-3 bg-primary-light/40 border-b border-primary-light">
        <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
          <span className="text-[10px] text-white font-bold">UnDF</span>
        </div>
        <p className="text-[11px] text-primary font-bold tracking-wide">
          UNIVERSIDADE DO DISTRITO FEDERAL
        </p>
      </div>

      {/* Data */}
      <div className="px-5 py-4 flex flex-col gap-2.5">
        {[
          { label: "Nome", value: nomeAluno },
          { label: "Matrícula", value: matricula },
          { label: "Curso", value: curso },
          { label: "Período", value: periodo },
          { label: "Emitido em", value: dataEmissao },
          { label: "Validade", value: validade },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-2">
            <span className="text-[11px] font-bold text-muted shrink-0">
              {label}
            </span>
            <span className="text-[11px] font-semibold text-foreground text-right">
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* QR mockado */}
      <div className="px-5 pb-4 flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
          <div className="grid grid-cols-3 gap-0.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="h-2.5 w-2.5 rounded-[2px]"
                style={{
                  backgroundColor:
                    [0, 2, 4, 6, 8].includes(i) ? "#0f172a" : "transparent",
                }}
              />
            ))}
          </div>
        </div>
        <p className="text-[10px] text-muted leading-tight">
          Código de validação
          <br />
          <span className="font-mono font-bold text-foreground">
            UNDF-{matricula.slice(-4)}-{dataEmissao.replace(/\//g, "")}
          </span>
        </p>
      </div>

      {/* Download button */}
      <div className="px-5 pb-5">
        <button
          id={`pdf-download-${tipoDocumento}`}
          onClick={handleDownload}
          className="w-full flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold transition-all duration-300"
          style={{
            backgroundColor: downloaded ? "#10b981" : "#5b21b6",
            color: "white",
          }}
        >
          {downloaded ? (
            <>
              <CheckCircle className="h-4 w-4" />
              Documento gerado com sucesso!
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Baixar PDF
            </>
          )}
        </button>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-1.5 px-5 pb-4">
        <AlertTriangle className="h-3 w-3 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-[9px] text-muted leading-tight">
          Documento para fins de demonstração do Hub UnDF MVP. Não representa
          documento oficial.
        </p>
      </div>
    </div>
  );
}
