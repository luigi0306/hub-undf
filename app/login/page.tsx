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
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-500/40 mb-4">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Hub UnDF</h1>
          <p className="text-slate-400 text-sm mt-1">Entre com sua conta institucional</p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-6 shadow-2xl shadow-black/40">
          <form className="flex flex-col gap-5" id="login-form" aria-label="Formulário de login">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="text-sm font-medium text-slate-300"
              >
                E-mail institucional
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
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
                  className="text-sm font-medium text-slate-300"
                >
                  Senha
                </label>
                <Link
                  href="#"
                  id="forgot-password-link"
                  className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Esqueci minha senha
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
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
            <Link href="/feed" id="login-submit-btn" className="w-full mt-1">
              <Button size="lg" className="w-full gap-2 group">
                Entrar na plataforma
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-500">
              Problemas de acesso?{" "}
              <Link
                href="#"
                id="login-support-link"
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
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
            className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            ← Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}
