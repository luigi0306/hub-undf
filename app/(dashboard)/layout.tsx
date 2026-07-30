"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Rss, Bot, UserCircle, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/home", label: "Início", icon: Home, id: "nav-home" },
  { href: "/feed", label: "Feed", icon: Rss, id: "nav-feed" },
  { href: "/assistente", label: "Assistente", icon: Bot, id: "nav-assistente" },
  { href: "/perfil", label: "Perfil", icon: UserCircle, id: "nav-perfil" },
];

const pageTitles: Record<string, string> = {
  "/home": "Início",
  "/feed": "Feed Colaborativo",
  "/assistente": "Assistente IA",
  "/perfil": "Meu Perfil",
  "/calendario": "Calendário",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Hub UnDF";

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <header
        className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 h-14 bg-surface/90 backdrop-blur-md shadow-[0_2px_15px_-5px_rgba(0,0,0,0.06)]"
        role="banner"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
            <GraduationCap className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-extrabold text-foreground tracking-tight">Hub UnDF</span>
        </div>

        <h2 className="absolute left-1/2 -translate-x-1/2 text-sm font-bold text-foreground">
          {title}
        </h2>

        <div className="w-16" aria-hidden="true" />
      </header>

      {/* Main content — padded for header and bottom nav */}
      <main className="flex-1 overflow-hidden flex flex-col pt-14 pb-16">{children}</main>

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
                "flex flex-col items-center justify-center gap-0.5 w-20 py-2 rounded-2xl transition-all duration-200",
                active
                  ? "text-primary"
                  : "text-muted hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center h-8 w-8 rounded-2xl transition-all duration-200",
                  active
                    ? "bg-primary-light scale-110"
                    : ""
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-all",
                    active ? "stroke-[2.5]" : "stroke-2"
                  )}
                />
              </span>
              <span className={cn("text-[10px] font-bold", active ? "text-primary" : "")}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
