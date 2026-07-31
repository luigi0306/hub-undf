"use client";

import { X, Image as ImageIcon, MapPin, Clock } from "lucide-react";

interface PublishModalProps {
  onClose: () => void;
  onPublish: () => void;
}

export function PublishModal({ onClose, onPublish }: PublishModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end sm:items-center sm:justify-center"
      role="dialog"
      aria-modal="true"
    >
      <button
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Fechar"
      />
      <div className="relative w-full sm:max-w-md bg-surface rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-center justify-between px-5 h-14 border-b border-border">
          <span className="text-sm font-extrabold text-foreground">
            Novo Grupo de Estudo
          </span>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-surface-2 transition-colors"
          >
            <X className="h-4 w-4 text-muted" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-primary">JS</span>
              </div>
              <div className="flex-1">
                <textarea
                  readOnly
                  value="Criando um grupo de estudos de Ecologia para a prova final! Vamos focar nos últimos 3 capítulos. Quem topa?"
                  className="w-full resize-none text-sm text-foreground bg-transparent focus:outline-none min-h-[60px]"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border overflow-hidden">
              <div className="h-32 bg-surface-2 flex items-center justify-center relative">
                <ImageIcon className="h-8 w-8 text-muted" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                  <span className="text-xs font-bold text-foreground">ecologia_banner.jpg</span>
                </div>
              </div>
              <div className="p-3 bg-surface">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Quarta-feira, 14h - 16h</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Biblioteca Central, Sala 2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <button
            onClick={onPublish}
            className="w-full rounded-full bg-primary py-3 text-sm font-bold text-white shadow-lg hover:opacity-90 active:scale-95 transition-all"
          >
            Publicar
          </button>
        </div>
      </div>
    </div>
  );
}
