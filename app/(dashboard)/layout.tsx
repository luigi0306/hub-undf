"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Rss, Bot, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/feed", label: "Feed", icon: Rss, id: "nav-feed" },
  { href: "/assistente", label: "Assistente", icon: Bot, id: "nav-assistente" },
  { href: "/perfil", label: "Perfil", icon: UserCircle, id: "nav-perfil" },
];

const pageTitles: Record<string, string> = {
  "/feed": "Feed Colaborativo",
  "/assistente": "Assistente IA",
  "/perfil": "Meu Perfil",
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
        className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-5 h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md"
        role="banner"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
            <GraduationCap className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white tracking-tight">Hub UnDF</span>
        </div>

        <h2 className="absolute left-1/2 -translate-x-1/2 text-sm font-semibold text-slate-200">
          {title}
        </h2>

        <div className="w-16" aria-hidden="true" />
      </header>

      {/* Main content — padded for header and bottom nav */}
      <main className="flex-1 overflow-hidden flex flex-col pt-14 pb-16">{children}</main>

      {/* Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-around h-16 border-t border-slate-800 bg-slate-950/90 backdrop-blur-md safe-area-pb"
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
                "flex flex-col items-center justify-center gap-0.5 w-20 py-2 rounded-xl transition-all duration-200",
                active
                  ? "text-violet-400"
                  : "text-slate-500 hover:text-slate-300"
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center h-8 w-8 rounded-xl transition-all duration-200",
                  active
                    ? "bg-violet-500/15 scale-110"
                    : "group-hover:bg-slate-800"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-all",
                    active ? "stroke-[2.5]" : "stroke-2"
                  )}
                />
              </span>
              <span className={cn("text-[10px] font-medium", active ? "text-violet-400" : "")}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
