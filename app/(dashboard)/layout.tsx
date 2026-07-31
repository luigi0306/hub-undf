"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  GraduationCap,
  Rss,
  Search,
  BookOpen,
  Bot,
  UserCircle,
  MessageCircle,
  X,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { MOCK_CONTACTS } from "@/lib/feed-data";

const navItems = [
  { href: "/feed", label: "Feed", icon: Rss, id: "nav-feed" },
  { href: "/pesquisar", label: "Pesquisar", icon: Search, id: "nav-pesquisar" },
  { href: "/assistente", label: "Jorge", icon: Bot, id: "nav-assistente" },
  {
    href: "/instituicao",
    label: "Instituição",
    icon: BookOpen,
    id: "nav-instituicao",
  },
  { href: "/perfil", label: "Perfil", icon: UserCircle, id: "nav-perfil" },
];

const pageTitles: Record<string, string> = {
  "/feed": "Feed",
  "/pesquisar": "Pesquisar",
  "/instituicao": "Instituição",
  "/assistente": "Jorge",
  "/perfil": "Meu Perfil",
};

// ─── Mock DM Modal ────────────────────────────────────────────────────────────

function DmInboxModal({ onClose }: { onClose: () => void }) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filtered = MOCK_CONTACTS.filter((c) =>
    c.nome.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Mensagens Diretas"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 h-14 bg-surface/90 backdrop-blur-md shadow-[0_2px_15px_-5px_rgba(0,0,0,0.06)]">
        <span className="text-sm font-extrabold text-foreground">
          Mensagens
        </span>
        <button
          id="dm-close-btn"
          onClick={onClose}
          aria-label="Fechar mensagens"
          className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-surface-2 transition-colors"
        >
          <X className="h-4 w-4 text-muted" />
        </button>
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-border">
        <input
          id="dm-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar contato..."
          className="w-full rounded-2xl bg-surface-2 px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
        />
      </div>

      {/* Contact list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-muted text-center py-8">
            Nenhum contato encontrado.
          </p>
        ) : (
          filtered.map((contact) => (
            <button
              key={contact.id}
              id={`dm-contact-${contact.id}`}
              onClick={() => {
                onClose();
                router.push(`/mensagens/${contact.id}`);
              }}
              className="flex items-center gap-3 rounded-2xl p-3 hover:bg-surface-2 transition-all text-left"
            >
              <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-primary">
                  {contact.iniciais}
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {contact.nome}
                </p>
                <p className="text-xs text-muted">{contact.curso}</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Layout principal ─────────────────────────────────────────────────────────

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Hub UnDF";
  const [dmOpen, setDmOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] w-full bg-zinc-50/50 flex justify-center">
      <div className="flex flex-col h-[100dvh] w-full max-w-lg bg-background relative sm:border-x border-border/50 shadow-2xl overflow-hidden [transform:translateZ(0)]">
        {/* Header */}
      <header
        className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 h-14 bg-surface/90 backdrop-blur-md shadow-[0_2px_15px_-5px_rgba(0,0,0,0.06)]"
        role="banner"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
            <GraduationCap className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-extrabold text-foreground tracking-tight">
            Hub UnDF
          </span>
        </div>

        <h2 className="absolute left-1/2 -translate-x-1/2 text-sm font-bold text-foreground">
          {title}
        </h2>

        {/* DM Icon with mock badge */}
        <button
          id="dm-inbox-btn"
          onClick={() => setDmOpen(true)}
          aria-label="Mensagens diretas"
          className="relative h-8 w-8 flex items-center justify-center rounded-full hover:bg-surface-2 transition-colors"
        >
          <MessageCircle className="h-5 w-5 text-muted" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
            <span className="text-[9px] font-bold text-white">3</span>
          </span>
        </button>
      </header>

      {/* Main content — padded for header and bottom nav */}
      <main className="flex-1 overflow-hidden flex flex-col pt-14 pb-16">
        {children}
      </main>

      {/* Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-around h-16 bg-surface/95 backdrop-blur-md shadow-[0_-2px_15px_-5px_rgba(0,0,0,0.06)] safe-area-pb"
        role="navigation"
        aria-label="Navegação principal"
      >
        {navItems.map(({ href, label, icon: Icon, id }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              id={id}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 w-16 py-2 rounded-2xl transition-all duration-200",
                active
                  ? "text-primary"
                  : "text-muted hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center h-8 w-8 rounded-2xl transition-all duration-200",
                  active ? "bg-primary-light scale-110" : "",
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-all",
                    active ? "stroke-[2.5]" : "stroke-2",
                  )}
                />
              </span>
              <span
                className={cn(
                  "text-[9px] font-bold",
                  active ? "text-primary" : "",
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

        {/* DM Modal */}
        {dmOpen && <DmInboxModal onClose={() => setDmOpen(false)} />}
      </div>
    </div>
  );
}
