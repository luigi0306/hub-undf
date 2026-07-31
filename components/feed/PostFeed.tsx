"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CalendarDays,
  Megaphone,
  PlusCircle,
  Users,
} from "lucide-react";
import { PostCard } from "./PostCard";
import { DmShareModal } from "./DmShareModal";
import { PublishModal } from "./PublishModal";
import { FEED_POSTS, FEED_FILTERS } from "@/lib/feed-data";
import type { Post } from "@/lib/feed-data";
import { PROPOSALS, PUBLIC_CONSULTATIONS } from "@/lib/participacao-data";
import { cn } from "@/lib/utils";

// Mock: em produção, viria do contexto de auth do Supabase
const MOCK_USER_ROLE: "gestao" | "aluno" = "aluno";

export function PostFeed() {
  const [localPosts, setLocalPosts] = useState<Post[]>(FEED_POSTS);
  const [activeFilter, setActiveFilter] = useState("todos");
  const [sharePost, setSharePost] = useState<Post | null>(null);
  const [showPublishInfo, setShowPublishInfo] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const filtered =
    activeFilter === "todos"
      ? localPosts
      : localPosts.filter((p) => p.tipo === activeFilter);

  const canPublishAll = MOCK_USER_ROLE === "gestao";
  const consultation = PUBLIC_CONSULTATIONS[0];
  const featuredProposal = PROPOSALS[0];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,680px)_minmax(260px,320px)] lg:justify-center lg:gap-6 xl:grid-cols-[minmax(0,720px)_320px] xl:gap-8">
          <section className="min-w-0" aria-label="Publicações do feed">
        {/* Top row */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs text-muted font-semibold">
            {filtered.length} publicaç{filtered.length === 1 ? "ão" : "ões"}
          </p>

          {/* Publish button */}
          <div className="relative">
            <button
              id="new-post-btn"
              aria-label="Nova publicação"
              onClick={() => setShowPublishInfo((v) => !v)}
              className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white shadow-[var(--shadow-soft)] hover:opacity-90 active:scale-95 transition-all"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Publicar
            </button>

            {/* Governance info tooltip */}
            {showPublishInfo && (
              <div className="absolute right-0 top-9 z-20 w-64 rounded-2xl bg-surface shadow-2xl border border-border p-4 text-left">
                <p className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-primary" />
                  Governança de publicações
                </p>
                {canPublishAll ? (
                  <p className="text-xs text-muted leading-relaxed">
                    Como perfil de Gestão, você pode publicar Comunicados,
                    Eventos, PIBIC e Iniciativas.
                  </p>
                ) : (
                  <>
                    <p className="text-xs text-muted leading-relaxed mb-3">
                      Estudantes podem publicar apenas{" "}
                      <span className="font-bold text-teal-600">
                        Grupos de Estudo
                      </span>
                      . Comunicados e eventos são publicados pela gestão.
                    </p>
                    <button
                      id="publish-grupo-btn"
                      className="w-full flex items-center justify-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition-all"
                      onClick={() => {
                        setShowPublishInfo(false);
                        setShowPublishModal(true);
                      }}
                    >
                      <Users className="h-3.5 w-3.5" />
                      Criar Grupo de Estudo
                    </button>
                  </>
                )}
                <button
                  onClick={() => setShowPublishInfo(false)}
                  className="text-[10px] text-muted hover:text-foreground w-full text-center mt-3 font-semibold"
                >
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
          {FEED_FILTERS.map(({ key, label }) => (
            <button
              key={key}
              id={`filter-${key}`}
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

        {/* Posts */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="h-12 w-12 rounded-full bg-surface-2 flex items-center justify-center">
              <PlusCircle className="h-6 w-6 text-muted" />
            </div>
            <p className="text-sm font-semibold text-muted">
              Nenhuma publicação nessa categoria ainda.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 lg:gap-5">
            {filtered.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onShare={(p) => setSharePost(p)}
              />
            ))}
          </div>
        )}
          </section>

          <aside className="hidden space-y-4 lg:block" aria-label="Painel complementar do feed">
            <div className="rounded-3xl bg-primary p-5 text-white shadow-[var(--shadow-soft)]">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-200">
                Olá, João
              </p>
              <h2 className="mt-1 text-base font-black">Seu Hub em um só lugar</h2>
              <p className="mt-2 text-xs leading-relaxed text-violet-100">
                Acompanhe oportunidades, participe da comunidade e peça ajuda ao Jorge.
              </p>
              <Link
                href="/assistente"
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Bot className="h-4 w-4" aria-hidden="true" />
                Conversar com Jorge
              </Link>
            </div>

            {consultation && (
              <div className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-2 text-amber-800">
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  <p className="text-[10px] font-extrabold uppercase tracking-wider">
                    Consulta aberta
                  </p>
                </div>
                <h2 className="mt-3 text-sm font-black leading-snug text-foreground">
                  {consultation.question}
                </h2>
                <p className="mt-2 text-xs font-semibold text-muted">
                  {consultation.participantCount} participantes demonstrativos
                </p>
                <Link
                  href="/participar/consultas"
                  className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Participar agora
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="rounded-3xl bg-surface p-5 shadow-[var(--shadow-soft)]">
              <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-primary">
                <Users className="h-4 w-4" aria-hidden="true" />
                Proposta em destaque
              </p>
              <h2 className="mt-3 text-sm font-black leading-snug text-foreground">
                {featuredProposal.title}
              </h2>
              <p className="mt-2 text-xs text-muted">
                {featuredProposal.supportCount} apoios demonstrativos
              </p>
              <Link
                href={`/participar/propostas/${featuredProposal.id}`}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Acompanhar proposta
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Link
              href="/calendario"
              className="flex min-h-14 items-center gap-3 rounded-3xl border border-border bg-surface p-4 text-sm font-extrabold text-foreground transition-colors hover:border-violet-200 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-100">
                <CalendarDays className="h-4 w-4 text-amber-800" aria-hidden="true" />
              </span>
              Ver calendário
            </Link>
          </aside>
        </div>
      </div>

      {/* DM Share Modal */}
      {sharePost && (
        <DmShareModal post={sharePost} onClose={() => setSharePost(null)} />
      )}

      {/* Publish Modal */}
      {showPublishModal && (
        <PublishModal
          onClose={() => setShowPublishModal(false)}
          onPublish={() => {
            const newPost: Post = {
              id: `post-mock-${Date.now()}`,
              tipo: "iniciativa",
              autor: "João da Silva",
              cargo: "Estudante · Engenharia de Software",
              iniciais: "JS",
              autorRole: "aluno",
              tempo: "Agora mesmo",
              conteudo: "Criando um grupo de estudos de Ecologia para a prova final! Vamos focar nos últimos 3 capítulos. Quem topa?",
              curtidas: 0,
              comentarios: 0,
            };
            setLocalPosts((prev) => [newPost, ...prev]);
            setShowPublishModal(false);
            setActiveFilter("todos");
          }}
        />
      )}
    </div>
  );
}
