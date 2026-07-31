"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  Suspense,
} from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Send, Sparkles, User, Bot, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClientId } from "@/lib/client-id";
import { PdfCard, type PdfCardProps } from "@/components/jorge/PdfCard";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface TextPart {
  type: "text";
  text: string;
}

interface ToolPart {
  type: "tool-invocation";
  toolCallId: string;
  toolName: string;
  state: "call" | "result";
  result?: unknown;
}

type MessagePart = TextPart | ToolPart;

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  parts: MessagePart[];
}

// ─── Sugestões ────────────────────────────────────────────────────────────────

const SUGGESTIONS = [
  "Como faço para trancar uma disciplina?",
  "Quais são os requisitos para o PIBIC?",
  "Preciso do meu comprovante de matrícula",
  "Como solicitar o passe livre estudantil?",
];

// ─── Hook do chat ─────────────────────────────────────────────────────────────
// Lê o stream SSE de UI Message e atualiza as mensagens incrementalmente

function useJorgeChat(feedContext: string | null) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<"ready" | "loading">("ready");

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || status === "loading") return;

      const userMsg: ChatMessage = {
        id: createClientId("user-message"),
        role: "user",
        parts: [{ type: "text", text }],
      };

      const currentMessages = [...messages, userMsg];
      setMessages(currentMessages);
      setStatus("loading");

      const assistantId = createClientId("assistant-message");
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: "assistant",
        parts: [],
      };

      setMessages((prev) => [...prev, assistantMsg]);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: currentMessages.map((m) => ({
              role: m.role,
              content: m.parts
                .filter((p): p is TextPart => p.type === "text")
                .map((p) => p.text)
                .join(""),
            })),
            feedContext: feedContext ?? undefined,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error(`Erro ${response.status}`);
        }

        const decoder = new TextDecoder();
        const reader = response.body.getReader();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data) as {
                type: string;
                delta?: string;
                toolCallId?: string;
                toolName?: string;
                input?: unknown;
                output?: unknown;
              };

              setMessages((prev) => {
                const idx = prev.findIndex((m) => m.id === assistantId);
                if (idx < 0) return prev;

                const updated = { ...prev[idx], parts: [...prev[idx].parts] };

                if (parsed.type === "text-delta" && parsed.delta) {
                  const textIdx = updated.parts.findIndex((p) => p.type === "text");
                  if (textIdx >= 0) {
                    const old = updated.parts[textIdx] as TextPart;
                    updated.parts[textIdx] = {
                      type: "text",
                      text: old.text + parsed.delta,
                    };
                  } else {
                    updated.parts.push({ type: "text", text: parsed.delta });
                  }
                } else if (
                  (parsed.type === "tool-input-available" ||
                    parsed.type === "tool-output-available") &&
                  parsed.toolCallId
                ) {
                  const toolIdx = updated.parts.findIndex(
                    (p) =>
                      p.type === "tool-invocation" &&
                      (p as ToolPart).toolCallId === parsed.toolCallId,
                  );
                  const existingName = toolIdx >= 0 ? (updated.parts[toolIdx] as ToolPart).toolName : "";
                  const newPart: ToolPart = {
                    type: "tool-invocation",
                    toolCallId: parsed.toolCallId,
                    toolName: parsed.toolName ?? existingName,
                    state: parsed.type === "tool-output-available" ? "result" : "call",
                    result:
                      parsed.type === "tool-output-available" ? parsed.output : undefined,
                  };
                  if (toolIdx >= 0) {
                    updated.parts[toolIdx] = newPart;
                  } else {
                    updated.parts.push(newPart);
                  }
                }

                const next = [...prev];
                next[idx] = updated;
                return next;
              });
            } catch {
              // linha não-JSON, ignora
            }
          }
        }

        setStatus("ready");
      } catch {
        setMessages((prev) => {
          const filtered = prev.filter((m) => m.id !== assistantId);
          return [
            ...filtered,
            {
              id: createClientId("error-message"),
              role: "assistant" as const,
              parts: [
                {
                  type: "text" as const,
                  text: "Ops, não consegui processar agora. Tente novamente em instantes.",
                },
              ],
            },
          ];
        });
        setStatus("ready");
      }
    },
    [messages, status, feedContext],
  );

  return { messages, status, sendMessage };
}

// ─── Avatar do Jorge ──────────────────────────────────────────────────────────

function JorgeAvatar({ size = 28 }: { size?: number }) {
  return (
    <div
      className="shrink-0 rounded-full overflow-hidden bg-white shadow-sm flex items-center justify-center"
      style={{ width: size, height: size, border: "1.5px solid #e9d5ff" }}
    >
      <Image
        src="/mascote-jorge.png"
        alt="Jorge"
        width={size}
        height={size}
        className="object-cover scale-110"
      />
    </div>
  );
}

// ─── Indicador de digitação ───────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <JorgeAvatar size={28} />
      <div
        className="rounded-3xl rounded-tl-sm shadow-[var(--shadow-soft)] px-5 py-3.5 flex flex-col gap-1.5"
        style={{ backgroundColor: "#E9D5FF" }}
      >
        <p className="text-[11px] font-bold text-primary/70 leading-tight">
          📄 O Jorge está lendo os editais...
        </p>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce"
              style={{
                animationDelay: `${i * 150}ms`,
                animationDuration: "800ms",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Renderização de mensagem ─────────────────────────────────────────────────

function FormattedAssistantText({ text }: { text: string }) {
  const segments = text.split(/(\*\*[\s\S]+?\*\*)/g);

  return (
    <>
      {segments.map((segment, index) =>
        segment.startsWith("**") && segment.endsWith("**") ? (
          <strong key={index} className="font-extrabold">
            {segment.slice(2, -2)}
          </strong>
        ) : (
          segment
        ),
      )}
    </>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  const textParts = message.parts.filter((p): p is TextPart => p.type === "text");
  const toolParts = message.parts.filter((p): p is ToolPart => p.type === "tool-invocation");

  return (
    <div
      className={cn(
        "flex items-end gap-2.5 w-full",
        isUser ? "flex-row-reverse" : "flex-row",
      )}
    >
      {/* Avatar */}
      {isUser ? (
        <div className="shrink-0 h-7 w-7 rounded-full bg-primary flex items-center justify-center mb-0.5 shadow-sm">
          <User className="h-3.5 w-3.5 text-white" />
        </div>
      ) : (
        <div className="mb-0.5">
          <JorgeAvatar size={28} />
        </div>
      )}

      <div
        className={cn(
          "max-w-[85%] flex flex-col gap-2",
          isUser ? "items-end" : "items-start",
        )}
      >
        {/* Text bubbles */}
        {textParts.map((part, i) => {
          if (!part.text.trim()) return null;
          return (
            <div
              key={i}
              className={cn(
                "px-5 py-3.5 text-sm leading-relaxed shadow-[var(--shadow-soft)]",
                isUser
                  ? "rounded-3xl rounded-tr-sm bg-primary text-white"
                  : "rounded-3xl rounded-tl-sm text-primary",
              )}
              style={!isUser ? { backgroundColor: "#E9D5FF" } : undefined}
            >
              {isUser ? part.text : <FormattedAssistantText text={part.text} />}
            </div>
          );
        })}

        {/* Tool invocations */}
        {toolParts.map((part) => {
          if (part.toolName !== "gerarDocumentoMockado") return null;
          if (part.state === "result" && part.result) {
            return (
              <div key={part.toolCallId} className="mt-1">
                <PdfCard {...(part.result as PdfCardProps)} />
              </div>
            );
          }
          return (
            <div
              key={part.toolCallId}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl"
              style={{ backgroundColor: "#E9D5FF" }}
            >
              <span className="text-xs text-primary font-semibold">
                📋 Gerando documento...
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Context banner ───────────────────────────────────────────────────────────

function FeedContextBanner({
  context,
  onDismiss,
}: {
  context: string;
  onDismiss: () => void;
}) {
  return (
    <div className="absolute -top-12 left-4 right-4 z-10 flex justify-center">
      <div className="animate-in slide-in-from-bottom-2 fade-in duration-300 max-w-[90%] inline-flex items-center gap-2.5 rounded-full bg-surface shadow-lg border border-border px-4 py-2">
        <div className="h-6 w-6 rounded-full bg-primary-light flex items-center justify-center shrink-0">
          <Bot className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold text-foreground truncate">
            Contexto: {context}
          </p>
        </div>
        <button onClick={onDismiss} className="shrink-0 p-1 hover:bg-surface-2 rounded-full transition-colors">
          <X className="h-3.5 w-3.5 text-muted hover:text-foreground transition-colors" />
        </button>
      </div>
    </div>
  );
}

// ─── Tela de boas-vindas ──────────────────────────────────────────────────────

function WelcomeScreen({ onSuggest }: { onSuggest: (text: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-2">
      <div className="relative">
        <div
          className="h-24 w-24 rounded-full overflow-hidden bg-white flex items-center justify-center shadow-[var(--shadow-soft)]"
          style={{ border: "2px solid #e9d5ff" }}
        >
          <Image
            src="/mascote-jorge.png"
            alt="Jorge, seu assistente"
            width={96}
            height={96}
            className="object-cover scale-110"
            priority
          />
        </div>
        <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-success border-2 border-surface flex items-center justify-center shadow-sm">
          <Sparkles className="h-3 w-3 text-white" />
        </span>
      </div>

      <div>
        <h2 className="text-xl font-extrabold text-foreground mb-1.5">
          Olá! Sou o <span className="gradient-text">Jorge</span> 🐾
        </h2>
        <p className="text-muted text-sm leading-relaxed max-w-[260px]">
          Seu assistente acadêmico. Tire dúvidas sobre regulamentos, prazos,
          documentos e procedimentos da UnDF.
        </p>
      </div>

      <div className="w-full flex flex-col gap-2">
        <p className="text-[11px] text-muted font-bold uppercase tracking-widest mb-1">
          Tente perguntar
        </p>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onSuggest(s)}
            className="text-left text-sm text-foreground rounded-2xl bg-surface shadow-[var(--shadow-soft)] px-5 py-4 hover:-translate-y-0.5 hover:ring-2 hover:ring-primary-light transition-all duration-200"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Inner (usa useSearchParams) ──────────────────────────────────────────────

function AssistenteInner() {
  const searchParams = useSearchParams();
  const rawContext = searchParams.get("context");
  const feedContext = rawContext || null;

  const [contextDismissed, setContextDismissed] = useState(false);
  const [input, setInput] = useState("");

  const effectiveFeedContext = contextDismissed ? null : feedContext;
  const { messages, status, sendMessage } = useJorgeChat(effectiveFeedContext);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isLoading = status === "loading";
  const visibleMessages = messages;

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
  }, [input]);

  const handleSend = useCallback(
    (text?: string) => {
      const question = (text ?? input).trim();
      if (!question || isLoading) return;
      setInput("");
      void sendMessage(question);
    },
    [input, isLoading, sendMessage],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col">

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        {visibleMessages.length === 0 ? (
          <WelcomeScreen onSuggest={(text) => handleSend(text)} />
        ) : (
          <div className="flex flex-col gap-4">
            {visibleMessages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="relative shrink-0 bg-surface/80 backdrop-blur-md px-4 py-4 shadow-[0_-5px_20px_-10px_rgba(0,0,0,0.05)]">
        {/* Context banner pill */}
        {feedContext && !contextDismissed && visibleMessages.length === 0 && (
          <FeedContextBanner
            context={feedContext}
            onDismiss={() => setContextDismissed(true)}
          />
        )}
        
        <div className="mx-auto flex w-full max-w-3xl items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              id="assistente-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Pergunte algo ao Jorge..."
              rows={1}
              disabled={isLoading}
              className={cn(
                "w-full resize-none rounded-3xl bg-background border-none px-5 py-3.5 pr-2 text-sm text-foreground placeholder:text-muted leading-relaxed shadow-[var(--shadow-soft)]",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                "disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200",
                "scrollbar-thin max-h-[120px]",
              )}
              style={{ height: "48px" }}
            />
          </div>

          <button
            id="assistente-send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            aria-label="Enviar mensagem"
            className={cn(
              "shrink-0 h-[48px] w-[48px] rounded-full flex items-center justify-center transition-all duration-200 shadow-[var(--shadow-soft)]",
              input.trim() && !isLoading
                ? "bg-primary text-white hover:opacity-90 active:scale-95"
                : "bg-surface-2 text-muted cursor-not-allowed",
            )}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[10px] text-muted text-center mt-3 font-semibold uppercase tracking-wider">
          Enter para enviar · Shift+Enter para nova linha
        </p>
      </div>
    </div>
  );
}

// ─── Página (com Suspense para useSearchParams) ───────────────────────────────

function JorgeLoadingFallback() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <JorgeAvatar size={48} />
        <p className="text-sm text-muted font-semibold">Carregando Jorge...</p>
      </div>
    </div>
  );
}

export default function AssistentePage() {
  return (
    <Suspense fallback={<JorgeLoadingFallback />}>
      <AssistenteInner />
    </Suspense>
  );
}
