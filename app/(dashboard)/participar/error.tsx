"use client";

import { AlertCircle, RotateCcw } from "lucide-react";

export default function ParticiparError({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-1 items-center justify-center px-5 py-8">
      <div className="max-w-sm rounded-3xl bg-surface p-6 text-center shadow-[var(--shadow-soft)]">
        <AlertCircle className="mx-auto h-8 w-8 text-rose-600" aria-hidden="true" />
        <h1 className="mt-3 text-lg font-black text-foreground">
          Não foi possível abrir o Conecta UnDF
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          O conteúdo demonstrativo não carregou agora. Tente novamente sem perder
          o restante da navegação do Hub.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-extrabold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
