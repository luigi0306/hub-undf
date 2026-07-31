import Link from "next/link";
import { ArrowLeft, FilePlus2 } from "lucide-react";
import { ProposalForm } from "@/components/participacao/ProposalForm";
import { DemoNotice } from "@/components/participacao/ParticipationUi";

export default function NovaPropostaPage() {
  return (
    <div className="flex-1 overflow-y-auto bg-mesh">
      <div className="mx-auto w-full max-w-4xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <Link
          href="/participar"
          className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-full text-xs font-extrabold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar ao Conecta UnDF
        </Link>

        <header className="mb-5 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <FilePlus2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
              Conecta UnDF
            </p>
            <h1 className="text-xl font-black text-foreground">Criar uma proposta</h1>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Escreva do seu jeito. O Jorge pode ajudar a organizar.
            </p>
          </div>
        </header>

        <DemoNotice className="mb-5" />
        <ProposalForm />
      </div>
    </div>
  );
}
