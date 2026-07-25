import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, ArrowRight, Users, BookOpen, BarChart3, Shield } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Participação Coletiva",
    desc: "Iniciativas estudantis e comunicados da reitoria em um só lugar.",
  },
  {
    icon: BookOpen,
    title: "Feed Colaborativo",
    desc: "Acompanhe projetos, eventos e novidades da comunidade UnDF.",
  },
  {
    icon: BarChart3,
    title: "Transparência Institucional",
    desc: "Acesse dados e relatórios acadêmicos de forma clara e acessível.",
  },
  {
    icon: Shield,
    title: "Assistente IA",
    desc: "Tire dúvidas e receba orientações com nosso assistente inteligente.",
  },
];

export default function HomePage() {
  return (
    <main className="bg-mesh min-h-full flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">Hub UnDF</span>
        </div>
        <Link href="/login">
          <Button variant="outline" size="sm" id="header-login-btn">
            Entrar
          </Button>
        </Link>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-8 animate-pulse">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          Plataforma em desenvolvimento ativo
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white max-w-3xl leading-tight mb-6">
          A universidade{" "}
          <span className="gradient-text">mais conectada</span>{" "}
          do Distrito Federal
        </h1>

        <p className="text-slate-400 text-lg max-w-xl mb-10 leading-relaxed">
          O Hub UnDF reúne estudantes, professores e gestores em uma plataforma única de
          gestão acadêmica participativa e transparência institucional.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/login" id="cta-acessar-plataforma">
            <Button size="lg" className="gap-2 group">
              Acessar Plataforma
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <a
            href="https://undf.edu.br"
            target="_blank"
            rel="noopener noreferrer"
            id="cta-site-oficial"
          >
            <Button variant="ghost" size="lg">
              Site Oficial UnDF
            </Button>
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 pb-20 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-5 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/20 flex items-center justify-center mb-4 group-hover:from-violet-600/30 group-hover:to-indigo-600/30 transition-all">
                <f.icon className="h-5 w-5 text-violet-400" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{f.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-slate-600 text-xs border-t border-slate-900">
        © {new Date().getFullYear()} Hub UnDF · Universidade do Distrito Federal
      </footer>
    </main>
  );
}
