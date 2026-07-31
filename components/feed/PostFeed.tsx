"use client";

import { useState } from "react";
import { PlusCircle, Users, AlertCircle } from "lucide-react";
import { PostCard } from "./PostCard";
import { DmShareModal } from "./DmShareModal";
import { PublishModal } from "./PublishModal";
import { FEED_POSTS, FEED_FILTERS } from "@/lib/feed-data";
import type { Post } from "@/lib/feed-data";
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

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-lg mx-auto px-4 py-6">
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
          <div className="flex flex-col gap-4">
            {filtered.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onShare={(p) => setSharePost(p)}
              />
            ))}
          </div>
        )}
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
              tipo: "iniciativa", // Or whatever we prefer
              autor: "João da Silva",
              curso: "Engenharia de Software",
              tempo: "Agora mesmo",
              conteudo: "Criando um grupo de estudos de Ecologia para a prova final! Vamos focar nos últimos 3 capítulos. Quem topa?",
              likes: 0,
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
