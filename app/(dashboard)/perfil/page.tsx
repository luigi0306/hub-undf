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
          <Avatar size="lg" className="ring-4 ring-primary-light mb-4">
            <AvatarFallback className="text-xl">JS</AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-extrabold text-foreground">João da Silva</h2>
          <p className="text-muted text-sm">joao.silva@undf.edu.br</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border-none px-3 py-1 text-xs font-bold text-emerald-700 shadow-[var(--shadow-soft)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Estudante Ativo
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 border-none px-3 py-1 text-xs font-semibold text-muted shadow-[var(--shadow-soft)]">
              5º Período
            </span>
          </div>
        </div>

        {/* Edit profile */}
        <div className="rounded-3xl bg-surface shadow-[var(--shadow-soft)] p-5 mb-6">
          <h3 className="text-sm font-bold text-foreground mb-4">Editar Perfil</h3>
          <div className="flex flex-col gap-4">
            {/* Nome */}
            <div>
              <label htmlFor="perfil-nome" className="text-xs font-semibold text-muted mb-1.5 block">
                Nome completo
              </label>
              <Input id="perfil-nome" defaultValue="João da Silva" />
            </div>

            {/* Curso */}
            <div>
              <label htmlFor="perfil-curso" className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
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
              <label htmlFor="perfil-email" className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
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
              <label htmlFor="perfil-celular" className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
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
            className="w-full gap-2 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
            Sair da conta
          </Button>
        </div>

        <p className="text-center text-[10px] text-muted mt-6 font-semibold">Hub UnDF v0.1.0 · Beta</p>
      </div>
    </div>
  );
}
