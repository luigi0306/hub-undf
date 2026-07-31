"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Bot,
  CalendarDays,
  Megaphone,
  MessageCircle,
  Rss,
  Search,
  UserCircle,
  X,
} from "lucide-react";
import { MOCK_CONTACTS } from "@/lib/feed-data";
import { cn } from "@/lib/utils";

const mobileNavItems = [
  { href: "/feed", label: "Feed", icon: Rss, id: "nav-feed" },
  { href: "/pesquisar", label: "Buscar", icon: Search, id: "nav-pesquisar" },
  {
    href: "/participar",
    label: "Participar",
    icon: Megaphone,
    id: "nav-participar",
  },
  { href: "/assistente", label: "Jorge", icon: Bot, id: "nav-assistente" },
  { href: "/perfil", label: "Perfil", icon: UserCircle, id: "nav-perfil" },
];

const desktopNavItems = [
  { href: "/feed", label: "Feed", icon: Rss },
  { href: "/pesquisar", label: "Pesquisar", icon: Search },
  { href: "/participar", label: "Conecta UnDF", icon: Megaphone },
  { href: "/assistente", label: "Jorge", icon: Bot },
  { href: "/instituicao", label: "Instituição", icon: BookOpen },
  { href: "/calendario", label: "Calendário", icon: CalendarDays },
  { href: "/perfil", label: "Perfil", icon: UserCircle },
];

const pageTitles: Record<string, string> = {
  "/feed": "Feed acadêmico",
  "/pesquisar": "Pesquisar",
  "/instituicao": "Instituição",
  "/assistente": "Jorge",
  "/perfil": "Meu perfil",
  "/calendario": "Calendário",
};

function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getPageTitle(pathname: string) {
  if (pathname.startsWith("/participar")) return "Conecta UnDF";
  if (pathname.startsWith("/mensagens")) return "Mensagens";
  if (pathname.startsWith("/perfil/")) return "Perfil acadêmico";
  return pageTitles[pathname] ?? "Hub UnDF";
}

function DmInboxModal({ onClose }: { onClose: () => void }) {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const filtered = MOCK_CONTACTS.filter((contact) =>
    contact.nome.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Mensagens diretas"
    >
      <div className="flex h-[min(85dvh,640px)] w-full max-w-md flex-col overflow-hidden rounded-t-[2rem] bg-background shadow-2xl sm:rounded-[2rem]">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-5">
          <div>
            <span className="text-sm font-extrabold text-foreground">Mensagens</span>
            <p className="text-[10px] font-semibold text-muted">Conversas demonstrativas</p>
          </div>
          <button
            id="dm-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Fechar mensagens"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-4 w-4 text-muted" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-border px-4 py-3">
          <label htmlFor="dm-search-input" className="sr-only">
            Buscar contato
          </label>
          <input
            id="dm-search-input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar contato..."
            className="w-full rounded-2xl bg-surface-2 px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-3">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">
              Nenhum contato encontrado.
            </p>
          ) : (
            filtered.map((contact) => (
              <button
                key={contact.id}
                id={`dm-contact-${contact.id}`}
                type="button"
                onClick={() => {
                  onClose();
                  router.push(`/mensagens/${contact.id}`);
                }}
                className="flex min-h-14 items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light">
                  <span className="text-xs font-bold text-primary">
                    {contact.iniciais}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{contact.nome}</p>
                  <p className="text-xs text-muted">{contact.curso}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title = getPageTitle(pathname);
  const [dmOpen, setDmOpen] = useState(false);

  return (
    <div className="flex h-[100dvh] min-h-[100dvh] w-full overflow-hidden bg-background">
      <aside className="hidden h-[100dvh] w-60 shrink-0 flex-col border-r border-border bg-surface lg:flex xl:w-64">
        <div className="flex h-20 items-center gap-3 border-b border-border px-6">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 shadow-[var(--shadow-soft)] ring-1 ring-border">
            <Image
              src="/logo-undf.jpeg"
              alt="Logo da Universidade do Distrito Federal"
              width={44}
              height={44}
              className="h-full w-full rounded-[10px] object-contain"
              priority
            />
          </div>
          <div>
            <p className="text-base font-black tracking-tight text-foreground">Hub UnDF</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Comunidade acadêmica
            </p>
          </div>
        </div>

        <nav
          className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-6"
          aria-label="Navegação principal para computador"
        >
          <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
            Plataforma
          </p>
          {desktopNavItems.map(({ href, label, icon: Icon }) => {
            const active = isActiveRoute(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-2xl px-3.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "bg-primary text-white shadow-[var(--shadow-soft)]"
                    : "text-slate-600 hover:bg-primary-light hover:text-primary",
                )}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="rounded-3xl border border-violet-100 bg-violet-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-black text-white">
                JS
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-foreground">João da Silva</p>
                <p className="truncate text-[10px] font-semibold text-muted">
                  Perfil demonstrativo
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <header
          className="z-40 flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur-md sm:px-6 lg:h-16 lg:px-8"
          role="banner"
        >
          <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-border">
              <Image
                src="/logo-undf.jpeg"
                alt="Logo da Universidade do Distrito Federal"
                width={36}
                height={36}
                className="h-full w-full rounded-[10px] object-contain"
                priority
              />
            </div>
            <span className="hidden text-sm font-extrabold tracking-tight text-foreground min-[360px]:inline">
              Hub UnDF
            </span>
          </div>

          <div className="hidden min-w-0 lg:block">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
              Hub UnDF
            </p>
            <h1 className="truncate text-base font-black text-foreground">{title}</h1>
          </div>

          <h1 className="pointer-events-none absolute left-1/2 max-w-[42%] -translate-x-1/2 truncate text-sm font-bold text-foreground lg:hidden">
            {title}
          </h1>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold text-emerald-700 md:inline-flex">
              MVP demonstrativo
            </span>
            <button
              id="dm-inbox-btn"
              type="button"
              onClick={() => setDmOpen(true)}
              aria-label="Mensagens diretas, 3 novas"
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <MessageCircle className="h-5 w-5 text-muted" aria-hidden="true" />
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
                3
              </span>
            </button>
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden pb-16 lg:pb-0">
          {children}
        </main>

        <nav
          className="safe-area-pb fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-border bg-surface/95 px-1 shadow-[0_-2px_15px_-5px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden"
          aria-label="Navegação principal móvel"
        >
          {mobileNavItems.map(({ href, label, icon: Icon, id }) => {
            const active = isActiveRoute(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                id={id}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-2xl py-1 text-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                  active ? "text-primary" : "hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-9 items-center justify-center rounded-2xl transition-colors",
                    active && "bg-primary-light",
                  )}
                >
                  <Icon
                    className={cn("h-5 w-5", active ? "stroke-[2.5]" : "stroke-2")}
                    aria-hidden="true"
                  />
                </span>
                <span className="max-w-full truncate text-[9px] font-bold">{label}</span>
              </Link>
            );
          })}
        </nav>

        {dmOpen && <DmInboxModal onClose={() => setDmOpen(false)} />}
      </div>
    </div>
  );
}
