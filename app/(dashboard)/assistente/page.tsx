"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Tipos ────────────────────────────────────────────────────────────────────

type Role = "user" | "assistant";

interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
}

// ─── Respostas simuladas (placeholder até integração com IA) ─────────────────

const MOCK_RESPONSES: Record<string, string> = {
  default:
    "Entendi sua dúvida! Assim que nossa integração com IA estiver ativa, terei respostas completas e precisas sobre a UnDF. Por enquanto, consulte o Portal do Aluno ou entre em contato com a secretaria acadêmica.",
  trancar:
    "Para trancar uma disciplina, acesse o Portal do Aluno > Matrícula > Trancamento de Disciplina. O prazo normalmente vai até a 4ª semana do semestre. Verifique o calendário acadêmico vigente.",
  colação:
    "Os requisitos para colação de grau são: integralização de todos os créditos obrigatórios e eletivos, aprovação no TCC (quando aplicável) e ausência de pendências financeiras. Procure a Coordenação do seu curso.",
  calendário:
    "O calendário acadêmico está disponível no Portal do Aluno e no site oficial da UnDF (undf.edu.br). Você também pode acompanhar eventos e datas importantes aqui no Hub UnDF!",
  revisão:
    "A solicitação de revisão de prova deve ser feita em até 3 dias úteis após a divulgação da nota, através do formulário na secretaria do seu departamento ou pelo Portal do Aluno.",
};

function getMockResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("trancar") || lower.includes("trancamento")) return MOCK_RESPONSES.trancar;
  if (lower.includes("colação") || lower.includes("grau") || lower.includes("formatura"))
    return MOCK_RESPONSES.colação;
  if (lower.includes("calendário") || lower.includes("datas")) return MOCK_RESPONSES.calendário;
  if (lower.includes("revisão") || lower.includes("prova") || lower.includes("nota"))
    return MOCK_RESPONSES.revisão;
  return MOCK_RESPONSES.default;
}

// ─── Sugestões iniciais ───────────────────────────────────────────────────────

const SUGGESTIONS = [
  "Como faço para trancar uma disciplina?",
  "Quais são os requisitos para colação de grau?",
  "Onde encontro o calendário acadêmico?",
  "Como solicitar revisão de prova?",
];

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

// ─── Componente de mensagem ───────────────────────────────────────────────────

function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-end gap-2.5 w-full",
        isUser ? "flex-row-reverse" : "flex-row"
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

      {/* Bubble */}
      <div
        className={cn(
          "max-w-[80%] px-5 py-3.5 text-sm leading-relaxed shadow-[var(--shadow-soft)]",
          isUser
            ? "rounded-3xl rounded-tr-sm bg-primary text-white"
            : "rounded-3xl rounded-tl-sm text-primary"
        )}
        style={
          !isUser
            ? { backgroundColor: "#E9D5FF" }
            : undefined
        }
      >
        {message.content}
      </div>
    </div>
  );
}

// ─── Indicador de "lendo os editais" ─────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <JorgeAvatar size={28} />
      <div
        className="rounded-3xl rounded-tl-sm shadow-[var(--shadow-soft)] px-5 py-3.5 flex flex-col gap-1.5"
        style={{ backgroundColor: "#E9D5FF" }}
      >
        {/* Texto indicativo */}
        <p className="text-[11px] font-bold text-primary/70 leading-tight">
          📄 O Jorge está lendo os editais...
        </p>
        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce"
              style={{ animationDelay: `${i * 150}ms`, animationDuration: "800ms" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tela de boas-vindas ──────────────────────────────────────────────────────

function WelcomeScreen({ onSuggest }: { onSuggest: (text: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-2">
      {/* Jorge com badge de online */}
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

      {/* Texto */}
      <div>
        <h2 className="text-xl font-extrabold text-foreground mb-1.5">
          Olá! Sou o{" "}
          <span className="gradient-text">Jorge</span> 🐾
        </h2>
        <p className="text-muted text-sm leading-relaxed max-w-[260px]">
          Seu assistente acadêmico. Tire dúvidas sobre regulamentos, prazos e
          procedimentos da UnDF.
        </p>
      </div>

      {/* Sugestões */}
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

// ─── Página principal ─────────────────────────────────────────────────────────

export default function AssistentePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Auto-resize do textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
  }, [input]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      const userMsg: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      // Simula latência da IA
      await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: getMockResponse(trimmed),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    },
    [isTyping]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-lg mx-auto">
      {/* ── Área de mensagens ── */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        {messages.length === 0 ? (
          <WelcomeScreen onSuggest={(text) => sendMessage(text)} />
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* ── Input fixo na base ── */}
      <div className="shrink-0 bg-surface/80 backdrop-blur-md px-4 py-4 shadow-[0_-5px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-end gap-2 max-w-lg mx-auto">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              id="assistente-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Pergunte algo ao Jorge..."
              rows={1}
              disabled={isTyping}
              className={cn(
                "w-full resize-none rounded-3xl bg-background border-none px-5 py-3.5 pr-2 text-sm text-foreground placeholder:text-muted leading-relaxed shadow-[var(--shadow-soft)]",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
                "disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200",
                "scrollbar-thin max-h-[120px]"
              )}
              style={{ height: "48px" }}
            />
          </div>

          {/* Botão de envio */}
          <button
            id="assistente-send-btn"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            aria-label="Enviar mensagem"
            className={cn(
              "shrink-0 h-[48px] w-[48px] rounded-full flex items-center justify-center transition-all duration-200 shadow-[var(--shadow-soft)]",
              input.trim() && !isTyping
                ? "bg-primary text-white hover:opacity-90 active:scale-95"
                : "bg-surface-2 text-muted cursor-not-allowed"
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
