"use client";

import { useState } from "react";
import { Search, Users, FolderOpen, Rss, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { cn } from "@/lib/utils";

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_PESSOAS = [
  {
    id: "p1",
    nome: "Ana Beatriz Ferreira",
    curso: "Direito · 4º Período",
    iniciais: "AB",
  },
  {
    id: "p2",
    nome: "Carlos Eduardo Lima",
    curso: "Eng. de Software · 6º Período",
    iniciais: "CL",
  },
  {
    id: "p3",
    nome: "Fernanda Cristina Souza",
    curso: "Psicologia · 2º Período",
    iniciais: "FC",
  },
  {
    id: "p4",
    nome: "Gabriel Mota Santos",
    curso: "Medicina · 8º Período",
    iniciais: "GM",
  },
  {
    id: "p5",
    nome: "Helena Costa Maia",
    curso: "Administração · 5º Período",
    iniciais: "HC",
  },
  {
    id: "p6",
    nome: "Igor Prado Alves",
    curso: "Eng. Civil · 3º Período",
    iniciais: "IP",
  },
];

const MOCK_PROJETOS = [
  {
    id: "pr1",
    titulo: "PIBIC — Algoritmos de ML para Reconhecimento de Padrões",
    tipo: "PIBIC",
    coordenador: "Prof. Dr. Alves",
    vagas: 2,
  },
  {
    id: "pr2",
    titulo: "Extensão — Conecta Comunidade",
    tipo: "Extensão",
    coordenador: "Pró-Reitoria de Extensão",
    vagas: 5,
  },
  {
    id: "pr3",
    titulo: "Hackathon UnDF 2026",
    tipo: "Evento",
    coordenador: "Liga Acadêmica de Tecnologia",
    vagas: 40,
  },
  {
    id: "pr4",
    titulo: "Grupo de Estudos em Algoritmos Avançados",
    tipo: "Grupo",
    coordenador: "Alunos de Computação",
    vagas: 8,
  },
];

const MOCK_PUBLICACOES = [
  {
    id: "pub1",
    titulo: "Calendário acadêmico 2026/2 aprovado",
    autor: "Reitoria UnDF",
    tempo: "há 2 horas",
  },
  {
    id: "pub2",
    titulo: "Hackathon UnDF 2026 — inscrições abertas!",
    autor: "Liga de Tecnologia",
    tempo: "há 2 dias",
  },
  {
    id: "pub3",
    titulo: "Parceria de intercâmbio com 3 federais",
    autor: "Reitoria UnDF",
    tempo: "há 4 dias",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function match(text: string, term: string) {
  return text.toLowerCase().includes(term.toLowerCase());
}

const tipoColors: Record<string, string> = {
  PIBIC: "bg-violet-50 text-violet-700 border-violet-200",
  Extensão: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Evento: "bg-blue-50 text-blue-700 border-blue-200",
  Grupo: "bg-teal-50 text-teal-700 border-teal-200",
};

// ─── Seção genérica ───────────────────────────────────────────────────────────

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="text-xs font-bold text-muted uppercase tracking-widest">
          {title}
        </h3>
      </div>
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">{children}</div>
    </div>
  );
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function PesquisarPage() {
  const [term, setTerm] = useState("");

  const pessoas = MOCK_PESSOAS.filter(
    (p) => match(p.nome, term) || match(p.curso, term),
  );
  const projetos = MOCK_PROJETOS.filter(
    (p) => match(p.titulo, term) || match(p.coordenador, term) || match(p.tipo, term),
  );
  const publicacoes = MOCK_PUBLICACOES.filter(
    (p) => match(p.titulo, term) || match(p.autor, term),
  );

  const hasResults = pessoas.length > 0 || projetos.length > 0 || publicacoes.length > 0;
  const hasSearched = term.length > 0;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        {/* Search bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            id="search-input"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar pessoas, projetos ou publicações…"
            autoFocus
            className="w-full rounded-3xl bg-surface shadow-[var(--shadow-soft)] pl-11 pr-10 py-3.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
          {term && (
            <button
              onClick={() => setTerm("")}
              aria-label="Limpar busca"
              className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-muted/20 hover:bg-muted/40 transition-colors"
            >
              <X className="h-3 w-3 text-muted" />
            </button>
          )}
        </div>

        {/* Empty / initial state */}
        {!hasSearched && (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-primary-light flex items-center justify-center">
              <Search className="h-7 w-7 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground mb-1">
                Encontre pessoas e projetos
              </p>
              <p className="text-xs text-muted max-w-[220px]">
                Busque colegas por nome ou curso, projetos PIBIC, grupos de
                estudo e publicações do feed.
              </p>
            </div>
          </div>
        )}

        {/* No results */}
        {hasSearched && !hasResults && (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="h-12 w-12 rounded-full bg-surface-2 flex items-center justify-center">
              <Search className="h-6 w-6 text-muted" />
            </div>
            <p className="text-sm font-semibold text-muted">
              Nenhum resultado para &quot;{term}&quot;
            </p>
          </div>
        )}

        {/* Results */}
        {hasSearched && hasResults && (
          <>
            {/* Pessoas */}
            {pessoas.length > 0 && (
              <Section icon={Users} title="Pessoas">
                {pessoas.map((p) => (
                  <Link
                    key={p.id}
                    href={`/perfil/${p.id}`}
                    id={`search-pessoa-${p.id}`}
                    className="flex items-center gap-3 rounded-2xl bg-surface shadow-[var(--shadow-soft)] p-3 cursor-pointer hover:shadow-md hover:bg-muted/5 hover:-translate-y-0.5 transition-all"
                  >
                    <Avatar size="sm" className="ring-2 ring-primary-light shrink-0">
                      <AvatarFallback className="text-xs">{p.iniciais}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">
                        {p.nome}
                      </p>
                      <p className="text-xs text-muted truncate">{p.curso}</p>
                    </div>
                    <button className="shrink-0 rounded-full bg-primary-light px-3 py-1 text-[10px] font-bold text-primary hover:bg-primary hover:text-white transition-all">
                      Ver perfil
                    </button>
                  </Link>
                ))}
              </Section>
            )}

            {/* Projetos */}
            {projetos.length > 0 && (
              <Section icon={FolderOpen} title="Projetos">
                {projetos.map((p) => (
                  <div
                    key={p.id}
                    id={`search-projeto-${p.id}`}
                    className="rounded-2xl bg-surface shadow-[var(--shadow-soft)] p-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold shrink-0",
                          tipoColors[p.tipo] ?? "bg-surface-2 text-muted",
                        )}
                      >
                        {p.tipo}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-foreground mb-1">
                      {p.titulo}
                    </p>
                    <p className="text-xs text-muted mb-3">{p.coordenador}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted font-semibold">
                        {p.vagas} vagas disponíveis
                      </span>
                      <button className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-white hover:opacity-90 transition-all">
                        Inscrever-se
                      </button>
                    </div>
                  </div>
                ))}
              </Section>
            )}

            {/* Publicações */}
            {publicacoes.length > 0 && (
              <Section icon={Rss} title="Publicações">
                {publicacoes.map((p) => (
                  <div
                    key={p.id}
                    id={`search-pub-${p.id}`}
                    className="flex items-center gap-3 rounded-2xl bg-surface shadow-[var(--shadow-soft)] p-3 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">
                        {p.titulo}
                      </p>
                      <p className="text-xs text-muted">
                        {p.autor} · {p.tempo}
                      </p>
                    </div>
                    <Rss className="h-4 w-4 text-muted shrink-0" />
                  </div>
                ))}
              </Section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
