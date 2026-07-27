import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Mail, Lock, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse sua conta no Hub UnDF",
};

export default function LoginPage() {
  return (
    <main className="bg-mesh min-h-full flex flex-col items-center justify-center px-4 py-12">
      {/* Card de login */}
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center shadow-[var(--shadow-soft)] mb-4">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Hub UnDF</h1>
          <p className="text-muted text-sm mt-1">Entre com sua conta institucional</p>
        </div>

        {/* Form */}
        <div className="rounded-3xl bg-surface p-6 shadow-[var(--shadow-soft)]">
          <form className="flex flex-col gap-5" id="login-form" aria-label="Formulário de login">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="text-sm font-semibold text-foreground"
              >
                E-mail institucional
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <Input
                  id="login-email"
                  type="email"
                  placeholder="seu.nome@undf.edu.br"
                  autoComplete="email"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Senha */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="text-sm font-semibold text-foreground"
                >
                  Senha
                </label>
                <Link
                  href="#"
                  id="forgot-password-link"
                  className="text-xs text-primary font-semibold hover:opacity-75 transition-opacity"
                >
                  Esqueci minha senha
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Submit */}
            <Link href="/home" id="login-submit-btn" className="w-full mt-1">
              <Button size="lg" className="w-full gap-2 group">
                Entrar na plataforma
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </form>

          <div className="mt-6 pt-5 text-center">
            <p className="text-xs text-muted">
              Problemas de acesso?{" "}
              <Link
                href="#"
                id="login-support-link"
                className="text-primary font-semibold hover:opacity-75 transition-opacity"
              >
                Contate o suporte
              </Link>
            </p>
          </div>
        </div>

        {/* Back link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            id="back-to-home-link"
            className="text-sm text-muted font-semibold hover:text-foreground transition-colors"
          >
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}
