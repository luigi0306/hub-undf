"use client";

import { useSyncExternalStore } from "react";
import { Heart, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const SESSION_EVENT = "voz-undf-session-change";

function subscribeToSession(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

function useSessionSupport(proposalId: string) {
  const key = `voz-undf:support:${proposalId}`;

  return useSyncExternalStore(
    subscribeToSession,
    () => window.sessionStorage.getItem(key) === "1",
    () => false,
  );
}

export function SupportButton({
  proposalId,
  baseCount,
  compact = false,
}: {
  proposalId: string;
  baseCount: number;
  compact?: boolean;
}) {
  const supported = useSessionSupport(proposalId);
  const key = `voz-undf:support:${proposalId}`;
  const supportCount = baseCount + (supported ? 1 : 0);

  function supportProposal() {
    if (supported) return;
    window.sessionStorage.setItem(key, "1");
    window.dispatchEvent(new Event(SESSION_EVENT));
  }

  return (
    <div className={cn("flex flex-col", compact ? "items-end" : "gap-2")}> 
      <button
        type="button"
        onClick={supportProposal}
        disabled={supported}
        aria-pressed={supported}
        className={cn(
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          supported
            ? "bg-emerald-100 text-emerald-800"
            : "bg-primary text-white hover:bg-violet-800",
          compact && "min-h-9 px-3",
        )}
      >
        {supported ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Heart className="h-4 w-4" aria-hidden="true" />
        )}
        {supported ? "Apoiada" : compact ? "Apoiar" : "Apoiar proposta"}
        <span className="sr-only">. Total: {supportCount} apoios</span>
      </button>
      {!compact && (
        <p className="text-center text-xs font-bold text-muted" aria-live="polite">
          {supported
            ? `Boa! Seu apoio foi registrado nesta demonstração. ${supportCount} apoios agora.`
            : `${supportCount} apoios da comunidade`}
        </p>
      )}
    </div>
  );
}
