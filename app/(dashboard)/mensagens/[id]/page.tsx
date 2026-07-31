"use client";

import { use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Heart, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { MOCK_CONTACTS, FEED_POSTS, type Post } from "@/lib/feed-data";
import { PostCard } from "@/components/feed/PostCard";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function MensagemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const postId = searchParams.get("postId");
  const [isLiked, setIsLiked] = useState(false);
  const [post, setPost] = useState<Post | null>(null);

  const contact = MOCK_CONTACTS.find((c) => c.id === id) || {
    id: "unknown",
    nome: "Usuário Desconhecido",
    curso: "",
    iniciais: "U",
  };

  useEffect(() => {
    // 1. Try sessionStorage first
    try {
      const cached = sessionStorage.getItem("dm_mock");
      if (cached) {
        setPost(JSON.parse(cached) as Post);
        return;
      }
    } catch (e) {
      // ignore
    }

    // 2. Try looking up in FEED_POSTS by ID (if query param exists)
    if (postId) {
      const found = FEED_POSTS.find((p) => p.id === postId);
      if (found) {
        setPost(found);
        return;
      }
    }

    // 3. Hardcoded fallback so it never looks empty
    setPost({
      id: "mock-fallback",
      tipo: "comunicado",
      autor: "Gestão UnDF",
      curso: "Administração",
      tempo: "1 hora atrás",
      conteudo: "Lembrete: O prazo para submissão de atividades complementares termina amanhã. Não deixem para a última hora!",
      likes: 12,
      comentarios: 2
    });
  }, [postId]);

  return (
    <div className="flex flex-col h-full bg-background absolute inset-0 z-50">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 h-16 bg-surface/90 backdrop-blur-md shadow-[0_2px_15px_-5px_rgba(0,0,0,0.06)] shrink-0">
        <button
          onClick={() => router.back()}
          className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-surface-2 transition-colors shrink-0 -ml-2"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-primary">{contact.iniciais}</span>
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-foreground">{contact.nome}</h2>
            <p className="text-[10px] font-semibold text-muted">Online agora</p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Date bubble */}
        <div className="flex justify-center my-2">
          <span className="text-[10px] font-bold text-muted bg-surface-2 px-3 py-1 rounded-full">
            Hoje
          </span>
        </div>

        {/* Message Bubble */}
        <div className="flex flex-col items-end gap-1">
          <div className="max-w-[85%] rounded-3xl rounded-tr-sm bg-primary p-1 shadow-md">
            {post ? (
              <div className="bg-background rounded-2xl overflow-hidden pointer-events-none">
                {/* Embedded Post inside message */}
                <div className="p-3 bg-surface-2/50 border-b border-border/50">
                  <p className="text-[10px] font-bold text-muted flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                      <span className="text-[8px] font-bold text-primary">{post.autor.charAt(0)}</span>
                    </span>
                    {post.autor}
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-xs text-foreground line-clamp-3 mb-2">{post.conteudo}</p>
                  {post.imageUrl && (
                    <div className="relative h-24 w-full rounded-xl overflow-hidden">
                      <Image
                        src={post.imageUrl}
                        alt="Imagem do post"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="px-4 py-3 text-sm text-white">Post não encontrado.</div>
            )}
            
            {/* Message Action (Like) */}
            <div className="flex justify-end px-3 py-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="flex items-center gap-1.5 transition-colors"
              >
                <Heart
                  className={cn("h-4 w-4 transition-all", isLiked ? "fill-red-500 text-red-500" : "text-white/70 hover:text-white")}
                />
              </button>
            </div>
          </div>
          <span className="text-[10px] text-muted mr-1 font-semibold">16:20</span>
        </div>
      </div>

      {/* Input Area (Mock - Readonly) */}
      <div className="shrink-0 bg-surface px-4 py-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-surface-2 rounded-full px-4 py-3 flex items-center gap-2 border border-border/50 cursor-not-allowed opacity-70">
            <span className="text-sm text-muted">Mensagem...</span>
          </div>
          <button
            disabled
            className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center shrink-0 opacity-50 cursor-not-allowed"
          >
            <Send className="h-5 w-5 text-primary" />
          </button>
        </div>
      </div>
    </div>
  );
}
