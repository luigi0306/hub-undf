"use client";

import { useState } from "react";
import { X, Send, Search } from "lucide-react";
import { MOCK_CONTACTS } from "@/lib/feed-data";
import type { Post } from "@/lib/feed-data";
import { useRouter } from "next/navigation";

interface DmShareModalProps {
  post: Post;
  onClose: () => void;
}

export function DmShareModal({ post, onClose }: DmShareModalProps) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filtered = MOCK_CONTACTS.filter((c) =>
    c.nome.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSend(contactId: string) {
    sessionStorage.setItem('dm_mock', JSON.stringify(post));
    onClose();
    router.push(`/mensagens/${contactId}?postId=${post.id}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Compartilhar publicação"
    >
      {/* Backdrop */}
      <button
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Fechar modal"
      />

      {/* Sheet */}
      <div className="relative w-full max-w-md bg-surface rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[75vh] animate-in slide-in-from-bottom-4 duration-300">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="h-1 w-10 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-3 border-b border-border">
          <div>
            <p className="text-sm font-extrabold text-foreground">
              Encaminhar publicação
            </p>
            <p className="text-xs text-muted truncate max-w-[240px]">
              {post.autor} · {post.conteudo.substring(0, 60)}...
            </p>
          </div>
          <button
            id="dm-share-close-btn"
            onClick={onClose}
            aria-label="Fechar"
            className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-surface-2 transition-colors shrink-0"
          >
            <X className="h-4 w-4 text-muted" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              id="dm-share-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar contato..."
              autoFocus
              className="w-full rounded-2xl bg-surface-2 pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Contacts */}
        <div className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col gap-2">
          {filtered.length === 0 ? (
            <p className="text-sm text-muted text-center py-8">
              Nenhum contato encontrado.
            </p>
          ) : (
            filtered.map((contact) => (
              <button
                key={contact.id}
                id={`dm-share-contact-${contact.id}`}
                onClick={() => handleSend(contact.id)}
                className="flex items-center gap-3 rounded-2xl p-3 hover:bg-surface-2 transition-all text-left"
              >
                <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-primary">
                    {contact.iniciais}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground">
                    {contact.nome}
                  </p>
                  <p className="text-xs text-muted">{contact.curso}</p>
                </div>
                <div className="shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-white">
                    <Send className="h-2.5 w-2.5" />
                    Enviar
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
