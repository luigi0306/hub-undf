"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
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
      <div
        className={cn(
          "shrink-0 h-7 w-7 rounded-full flex items-center justify-center mb-0.5",
          isUser
            ? "bg-gradient-to-br from-violet-600 to-indigo-600"
            : "bg-slate-800 border border-slate-700"
        )}
      >
        {isUser ? (
          <User className="h-3.5 w-3.5 text-white" />
        ) : (
          <Bot className="h-3.5 w-3.5 text-violet-400" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-br-sm bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/20"
            : "rounded-bl-sm bg-slate-800/80 border border-slate-700/50 text-slate-200"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}

// ─── Indicador de "digitando" ─────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <div className="shrink-0 h-7 w-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
        <Bot className="h-3.5 w-3.5 text-violet-400" />
      </div>
      <div className="rounded-2xl rounded-bl-sm bg-slate-800/80 border border-slate-700/50 px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: "800ms" }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Tela de boas-vindas ──────────────────────────────────────────────────────

function WelcomeScreen({ onSuggest }: { onSuggest: (text: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-2">
      {/* Ícone */}
      <div className="relative">
        <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-500/40">
          <Bot className="h-10 w-10 text-white" />
        </div>
        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
          <Sparkles className="h-2.5 w-2.5 text-white" />
        </span>
      </div>

      {/* Texto */}
      <div>
        <h2 className="text-xl font-bold text-white mb-1.5">
          Olá! Sou o{" "}
          <span className="gradient-text">Uni</span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed max-w-[260px]">
          Seu assistente acadêmico. Tire dúvidas sobre regulamentos, prazos e
          procedimentos da UnDF.
        </p>
      </div>

      {/* Sugestões */}
      <div className="w-full flex flex-col gap-2">
        <p className="text-[11px] text-slate-600 font-medium uppercase tracking-widest mb-1">
          Tente perguntar
        </p>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onSuggest(s)}
            className="text-left text-sm text-slate-400 rounded-xl border border-slate-800 px-4 py-3 hover:border-violet-500/40 hover:text-slate-200 hover:bg-slate-900/60 transition-all duration-200"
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
      <div className="shrink-0 border-t border-slate-800 bg-slate-950/80 backdrop-blur-md px-4 py-3">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              id="assistente-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Mensagem para o Uni..."
              rows={1}
              disabled={isTyping}
              className={cn(
                "w-full resize-none rounded-2xl border border-slate-700 bg-slate-800/60 px-4 py-3 pr-2 text-sm text-slate-100 placeholder:text-slate-500 leading-relaxed",
                "focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent",
                "disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200",
                "scrollbar-thin max-h-[120px]"
              )}
              style={{ height: "46px" }}
            />
          </div>

          {/* Botão de envio */}
          <button
            id="assistente-send-btn"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            aria-label="Enviar mensagem"
            className={cn(
              "shrink-0 h-[46px] w-[46px] rounded-2xl flex items-center justify-center transition-all duration-200",
              input.trim() && !isTyping
                ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:from-violet-500 hover:to-indigo-500 active:scale-95"
                : "bg-slate-800 text-slate-600 cursor-not-allowed"
            )}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[10px] text-slate-700 text-center mt-2">
          Enter para enviar · Shift+Enter para nova linha
        </p>
      </div>
    </div>
  );
}
