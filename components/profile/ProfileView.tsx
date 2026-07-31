"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  GraduationCap,
  Mail,
  Phone,
  FlaskConical,
  Users,
  BookOpen,
  CalendarDays,
  MapPin,
  Edit2,
  X
} from "lucide-react";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  period: string;
  course: string;
  phone: string;
  initials: string;
}

interface ProfileViewProps {
  user: UserProfile;
  isOwnProfile?: boolean;
}

export function ProfileView({ user, isOwnProfile = false }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-4xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        {/* Profile header */}
        <div className="flex flex-col items-center text-center mb-8 py-4">
          <Avatar size="lg" className="ring-4 ring-primary-light mb-4">
            <AvatarFallback className="text-xl">{user.initials}</AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-extrabold text-foreground">{user.name}</h2>
          <p className="text-muted text-sm">{user.email}</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 border-none px-3 py-1 text-xs font-bold text-emerald-700 shadow-[var(--shadow-soft)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {user.role}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 border-none px-3 py-1 text-xs font-semibold text-muted shadow-[var(--shadow-soft)]">
              {user.period}
            </span>
          </div>
        </div>

        {/* Profile Info / Edit */}
        <div className="rounded-3xl bg-surface shadow-[var(--shadow-soft)] p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-foreground">
              {isOwnProfile ? "Meus Dados" : "Dados Pessoais"}
            </h3>
            {isOwnProfile && (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                {isEditing ? (
                  <>
                    <X className="h-3 w-3" /> Cancelar
                  </>
                ) : (
                  <>
                    <Edit2 className="h-3 w-3" /> Editar Perfil
                  </>
                )}
              </button>
            )}
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            {/* Nome */}
            <div>
              <label className="text-xs font-semibold text-muted mb-1.5 block">
                Nome completo
              </label>
              {isEditing ? (
                <Input defaultValue={user.name} />
              ) : (
                <p className="text-sm font-bold text-foreground">{user.name}</p>
              )}
            </div>

            {/* Curso */}
            <div>
              <label className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                Curso
              </label>
              {isEditing ? (
                <Input defaultValue={user.course} />
              ) : (
                <p className="text-sm font-bold text-foreground">{user.course}</p>
              )}
            </div>

            {/* E-mail */}
            <div>
              <label className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
                E-mail
              </label>
              {isEditing ? (
                <Input type="email" defaultValue={user.email} />
              ) : (
                <p className="text-sm font-bold text-foreground">{user.email}</p>
              )}
            </div>

            {/* Celular */}
            <div>
              <label className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Celular
              </label>
              {isEditing ? (
                <Input type="tel" defaultValue={user.phone} />
              ) : (
                <p className="text-sm font-bold text-foreground">{user.phone || "Não informado"}</p>
              )}
            </div>

            {isEditing && (
              <Button size="sm" className="self-end mt-1" onClick={() => setIsEditing(false)}>
                Salvar alterações
              </Button>
            )}
          </div>
        </div>

        {/* Projetos */}
        <div className="rounded-3xl bg-surface shadow-[var(--shadow-soft)] p-5 mb-6">
          <h3 className="text-sm font-bold text-foreground mb-4">Projetos</h3>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">

            {/* PIBIC */}
            <div className="flex items-start gap-3 rounded-2xl bg-violet-50 border border-violet-100 p-3.5">
              <div className="h-9 w-9 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
                <FlaskConical className="h-4.5 w-4.5 text-violet-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold text-violet-700 bg-violet-100 rounded-full px-2 py-0.5">
                    PIBIC
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground leading-snug">
                  Algoritmos de ML para Reconhecimento de Padrões
                </p>
                <p className="text-xs text-muted mt-1 flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  Orientador: Prof. Dr. Alves
                </p>
                <p className="text-xs text-muted flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  Desde março de 2026
                </p>
              </div>
            </div>

            {/* Extensão */}
            <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-100 p-3.5">
              <div className="h-9 w-9 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                <BookOpen className="h-4.5 w-4.5 text-emerald-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 rounded-full px-2 py-0.5">
                    Extensão
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground leading-snug">
                  Conecta Comunidade
                </p>
                <p className="text-xs text-muted mt-1 flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  Pró-Reitoria de Extensão
                </p>
                <p className="text-xs text-muted flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  Desde janeiro de 2026
                </p>
              </div>
            </div>

            {/* Grupo de Estudo */}
            <div className="flex items-start gap-3 rounded-2xl bg-teal-50 border border-teal-100 p-3.5">
              <div className="h-9 w-9 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
                <Users className="h-4.5 w-4.5 text-teal-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold text-teal-700 bg-teal-100 rounded-full px-2 py-0.5">
                    Grupo de Estudo
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground leading-snug">
                  Algoritmos Avançados
                </p>
                <p className="text-xs text-muted mt-1 flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  Terças e quintas · 18h–20h
                </p>
                <p className="text-xs text-muted flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  Laboratório B-204
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Identidade demonstrativa do MVP */}
        {isOwnProfile && (
          <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4 text-center">
            <p className="text-xs font-bold text-violet-900">
              Perfil demonstrativo selecionado automaticamente
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-violet-700">
              O MVP não utiliza autenticação ou dados institucionais reais.
            </p>
            <p className="mt-4 text-[10px] font-semibold text-muted">
              Hub UnDF v0.1.0 · Beta
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
