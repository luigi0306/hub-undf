import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, LogOut, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meu Perfil",
  description: "Configurações e informações do seu perfil no Hub UnDF.",
};

export default function PerfilPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Profile header */}
        <div className="flex flex-col items-center text-center mb-8 py-4">
          <Avatar size="lg" className="ring-4 ring-violet-500/30 mb-4">
            <AvatarFallback className="text-xl">JS</AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-bold text-white">João da Silva</h2>
          <p className="text-slate-400 text-sm">joao.silva@undf.edu.br</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Estudante Ativo
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-400">
              5º Período
            </span>
          </div>
        </div>

        {/* Edit profile */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-5 mb-6">
          <h3 className="text-sm font-semibold text-white mb-4">Editar Perfil</h3>
          <div className="flex flex-col gap-4">
            {/* Nome */}
            <div>
              <label htmlFor="perfil-nome" className="text-xs text-slate-400 mb-1.5 block">
                Nome completo
              </label>
              <Input id="perfil-nome" defaultValue="João da Silva" />
            </div>

            {/* Curso */}
            <div>
              <label htmlFor="perfil-curso" className="text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-slate-500" />
                Curso
              </label>
              <Input
                id="perfil-curso"
                placeholder="Ex: Engenharia de Software"
                defaultValue="Engenharia de Software"
              />
            </div>

            {/* E-mail */}
            <div>
              <label htmlFor="perfil-email" className="text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                E-mail
              </label>
              <Input
                id="perfil-email"
                type="email"
                placeholder="seu.email@undf.edu.br"
                defaultValue="joao.silva@undf.edu.br"
              />
            </div>

            {/* Celular */}
            <div>
              <label htmlFor="perfil-celular" className="text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                Celular
              </label>
              <Input
                id="perfil-celular"
                type="tel"
                placeholder="(61) 9 0000-0000"
              />
            </div>

            <Button id="perfil-salvar-btn" size="sm" className="self-end mt-1">
              Salvar alterações
            </Button>
          </div>
        </div>

        {/* Logout */}
        <div>
          <Button
            id="logout-btn"
            variant="outline"
            className="w-full gap-2 border-red-900/50 text-red-400 hover:bg-red-950/30 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" />
            Sair da conta
          </Button>
        </div>

        <p className="text-center text-[10px] text-slate-700 mt-6">Hub UnDF v0.1.0 · Beta</p>
      </div>
    </div>
  );
}
