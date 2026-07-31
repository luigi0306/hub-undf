"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Clock,
  MessageSquare,
  Bot,
  Send,
  CalendarPlus,
  FlaskConical,
  Users,
  Heart,
} from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Post, PostTipo } from "@/lib/feed-data";

// ─── Badge config ─────────────────────────────────────────────────────────────

const badgeConfig: Record<
  PostTipo,
  {
    label: string;
    color: string;
    bg: string;
    avatarRing: string;
  }
> = {
  comunicado: {
    label: "Comunicado",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    avatarRing: "ring-amber-300",
  },
  evento: {
    label: "Evento",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
    avatarRing: "ring-blue-300",
  },
  pibic: {
    label: "PIBIC",
    color: "text-violet-700",
    bg: "bg-violet-50 border-violet-200",
    avatarRing: "ring-violet-300",
  },
  iniciativa: {
    label: "Iniciativa",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
    avatarRing: "ring-emerald-300",
  },
  "grupo-estudo": {
    label: "Grupo de Estudo",
    color: "text-teal-700",
    bg: "bg-teal-50 border-teal-200",
    avatarRing: "ring-teal-300",
  },
};

const ctaIconMap: Record<PostTipo, React.ComponentType<{ className?: string }>> =
  {
    comunicado: CalendarPlus,
    evento: CalendarPlus,
    pibic: FlaskConical,
    iniciativa: Users,
    "grupo-estudo": Users,
  };

// ─── PostCard ─────────────────────────────────────────────────────────────────

interface PostCardProps {
  post: Post;
  onShare: (post: Post) => void;
}

export function PostCard({ post, onShare }: PostCardProps) {
  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.curtidas);

  const badge = badgeConfig[post.tipo];
  const CtaIcon = ctaIconMap[post.tipo];

  function handleLike() {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  }

  function handleAskJorge() {
    const ctx = encodeURIComponent(post.conteudo.substring(0, 500));
    router.push(`/assistente?postId=${post.id}&context=${ctx}`);
  }

  return (
    <Card
      id={post.id}
      className="overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(91,33,182,0.12)] hover:-translate-y-0.5"
    >
      <CardHeader>
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <Avatar
            size="md"
            className={cn("ring-2 shrink-0", badge.avatarRing)}
          >
            {post.avatarUrl ? (
              <AvatarImage
                src={post.avatarUrl}
                alt={`Logo de ${post.autor}`}
                className={cn(
                  post.avatarUrl === "/logo-casis.jpg"
                    ? "scale-110 object-cover"
                    : "bg-white object-contain p-0.5",
                )}
              />
            ) : (
              <AvatarFallback className="text-xs">{post.iniciais}</AvatarFallback>
            )}
          </Avatar>

          {/* Author info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-foreground text-sm truncate">
                {post.autor}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                  badge.bg,
                  badge.color,
                )}
              >
                {badge.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-muted truncate">{post.cargo}</span>
              <span className="text-muted/40">·</span>
              <span className="flex items-center gap-1 text-xs text-muted shrink-0">
                <Clock className="h-3 w-3" />
                {post.tempo}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Image */}
        {post.imageUrl && (
          <div className="relative mt-1 mb-4 aspect-video w-full overflow-hidden rounded-2xl">
            <Image
              src={post.imageUrl}
              alt={`Imagem da publicação de ${post.autor}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 512px"
            />
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        )}

        {/* Content */}
        <p className="text-foreground/80 text-sm leading-relaxed mb-4">
          {post.conteudo}
        </p>

        {/* CTA Button */}
        {post.ctaLabel && (
          <Button
            id={`cta-${post.id}`}
            size="sm"
            className="w-full mb-4 gap-2 font-bold"
          >
            <CtaIcon className="h-4 w-4" />
            {post.ctaLabel}
          </Button>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 pt-3 border-t border-surface-2">
          {/* Like */}
          <button
            id={`like-${post.id}`}
            aria-label={`${likeCount} curtidas`}
            onClick={handleLike}
            className={cn(
              "flex items-center gap-1.5 text-xs transition-all group",
              liked ? "text-rose-500 font-semibold" : "text-muted hover:text-rose-400",
            )}
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5 transition-all group-hover:scale-110",
                liked ? "fill-rose-500" : "",
              )}
            />
            <span>{likeCount}</span>
          </button>

          {/* Comments count */}
          <button
            aria-label={`${post.comentarios} comentários`}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-primary transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{post.comentarios}</span>
          </button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Ask Jorge */}
          <button
            id={`ask-jorge-${post.id}`}
            onClick={handleAskJorge}
            aria-label="Tirar dúvida com Jorge"
            className="flex items-center gap-1 text-[11px] font-semibold text-primary/70 hover:text-primary transition-colors rounded-full hover:bg-primary-light px-2 py-1"
          >
            <Bot className="h-3.5 w-3.5" />
            Perguntar ao Jorge
          </button>

          {/* Share DM */}
          <button
            id={`share-${post.id}`}
            onClick={() => onShare(post)}
            aria-label="Compartilhar via mensagem"
            className="flex items-center justify-center h-6 w-6 rounded-full text-muted hover:text-primary hover:bg-primary-light transition-all"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
