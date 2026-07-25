import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Megaphone,
  Lightbulb,
  Clock,
  ChevronRight,
  PlusCircle,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feed Colaborativo",
  description: "Acompanhe iniciativas estudantis e comunicados da reitoria.",
};

interface Post {
  id: string;
  autor: string;
  cargo: string;
  iniciais: string;
  tipo: "iniciativa" | "comunicado";
  conteudo: string;
  tempo: string;
  curtidas: number;
  comentarios: number;
}

const mockedPosts: Post[] = [
  {
    id: "post-001",
    autor: "Reitoria UnDF",
    cargo: "Assessoria de Comunicação",
    iniciais: "RU",
    tipo: "comunicado",
    conteudo:
      "Informamos que o calendário acadêmico de 2026/2 foi aprovado pelo Conselho Universitário. As aulas do segundo semestre terão início em 10 de agosto. Acesse o Portal do Aluno para conferir todas as datas.",
    tempo: "há 2 horas",
    curtidas: 84,
    comentarios: 12,
  },
  {
    id: "post-002",
    autor: "Coletivo Sustentável UnDF",
    cargo: "Iniciativa Estudantil",
    iniciais: "CS",
    tipo: "iniciativa",
    conteudo:
      "🌱 Lançamos o projeto \"Campus Verde\"! Nossa meta é instalar 20 pontos de coleta seletiva no campus até setembro. Precisamos de voluntários para as equipes de conscientização e logística. Acesse o link na bio para se inscrever!",
    tempo: "há 5 horas",
    curtidas: 137,
    comentarios: 29,
  },
  {
    id: "post-003",
    autor: "Pró-Reitoria Acadêmica",
    cargo: "Coordenadoria de Graduação",
    iniciais: "PA",
    tipo: "comunicado",
    conteudo:
      "ATENÇÃO: O prazo de inscrições para a Semana de Iniciação Científica foi prorrogado até 30 de julho. Estudantes de todos os cursos podem submeter trabalhos. Mais informações na Resolução PRA-2026/12.",
    tempo: "há 1 dia",
    curtidas: 52,
    comentarios: 7,
  },
  {
    id: "post-004",
    autor: "Liga Acadêmica de Tecnologia",
    cargo: "Iniciativa Estudantil",
    iniciais: "LT",
    tipo: "iniciativa",
    conteudo:
      "🚀 Hackathon UnDF 2026 está chegando! 48 horas de desenvolvimento, mentorias com profissionais do mercado e prêmios incríveis. Inscrições abertas para times de 2 a 4 pessoas. Data: 15 e 16 de agosto. Garanta sua vaga!",
    tempo: "há 2 dias",
    curtidas: 210,
    comentarios: 44,
  },
  {
    id: "post-005",
    autor: "Diretório Central dos Estudantes",
    cargo: "Representação Estudantil",
    iniciais: "DC",
    tipo: "iniciativa",
    conteudo:
      "Resultado da assembleia estudantil: por 78% dos votos, aprovamos a proposta de ampliação do horário da biblioteca universitária para 24h durante o período de provas. Encaminharemos a pauta à Reitoria na próxima semana.",
    tempo: "há 3 dias",
    curtidas: 189,
    comentarios: 33,
  },
  {
    id: "post-006",
    autor: "Reitoria UnDF",
    cargo: "Gabinete do Reitor",
    iniciais: "RU",
    tipo: "comunicado",
    conteudo:
      "A UnDF firmou parceria com 3 universidades federais para intercâmbio acadêmico sem custos adicionais. São 50 vagas disponíveis para estudantes do 3º ao 6º período. As candidaturas abrem na próxima segunda-feira.",
    tempo: "há 4 dias",
    curtidas: 301,
    comentarios: 67,
  },
];

const badgeConfig = {
  comunicado: {
    label: "Comunicado",
    icon: Megaphone,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    avatarRing: "ring-amber-500/30",
  },
  iniciativa: {
    label: "Iniciativa",
    icon: Lightbulb,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    avatarRing: "ring-emerald-500/30",
  },
};

function PostCard({ post }: { post: Post }) {
  const badge = badgeConfig[post.tipo];
  const BadgeIcon = badge.icon;

  return (
    <Card id={post.id} className="transition-all duration-300 hover:border-slate-700 hover:shadow-2xl hover:shadow-black/30 hover:-translate-y-0.5">
      <CardHeader>
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <Avatar
            size="md"
            className={`ring-2 ${badge.avatarRing} shrink-0`}
          >
            <AvatarFallback className="text-xs">{post.iniciais}</AvatarFallback>
          </Avatar>

          {/* Author info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-white text-sm truncate">{post.autor}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${badge.bg} ${badge.color}`}
              >
                <BadgeIcon className="h-2.5 w-2.5" />
                {badge.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-slate-500 truncate">{post.cargo}</span>
              <span className="text-slate-700">·</span>
              <span className="flex items-center gap-1 text-xs text-slate-600 shrink-0">
                <Clock className="h-3 w-3" />
                {post.tempo}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-slate-300 text-sm leading-relaxed">{post.conteudo}</p>

        {/* Actions */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-slate-800">
          <button
            aria-label={`${post.curtidas} curtidas`}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-400 transition-colors group"
          >
            <TrendingUp className="h-3.5 w-3.5 group-hover:scale-110 transition-transform" />
            <span>{post.curtidas}</span>
          </button>
          <button
            aria-label={`${post.comentarios} comentários`}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-400 transition-colors"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            <span>{post.comentarios} comentários</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function FeedPage() {
  return (
    <div className="flex-1 overflow-y-auto">
    <div className="max-w-lg mx-auto px-4 py-6">
      {/* Page intro */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-slate-400 text-xs mt-0.5">
            {mockedPosts.length} publicações recentes
          </p>
        </div>
        <button
          id="new-post-btn"
          aria-label="Nova publicação"
          className="flex items-center gap-1.5 rounded-xl bg-violet-600/15 border border-violet-500/20 px-3 py-2 text-xs font-medium text-violet-400 hover:bg-violet-600/25 transition-all"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          Publicar
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {["Todos", "Comunicados", "Iniciativas"].map((filter) => (
          <button
            key={filter}
            id={`filter-${filter.toLowerCase()}`}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium border transition-all ${
              filter === "Todos"
                ? "bg-violet-600 border-violet-600 text-white"
                : "border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Posts list */}
      <div className="flex flex-col gap-4">
        {mockedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
    </div>
  );
}
