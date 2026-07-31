export default function ParticiparLoading() {
  return (
    <div className="flex-1 overflow-hidden px-4 py-5" role="status" aria-label="Carregando Conecta UnDF">
      <div className="mx-auto w-full max-w-7xl animate-pulse space-y-4 motion-reduce:animate-none">
        <div className="h-80 rounded-[2rem] bg-violet-200" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 rounded-3xl bg-slate-200" />
          <div className="h-24 rounded-3xl bg-slate-200" />
        </div>
        <div className="h-52 rounded-3xl bg-slate-200" />
        <span className="sr-only">Carregando conteúdo demonstrativo...</span>
      </div>
    </div>
  );
}
