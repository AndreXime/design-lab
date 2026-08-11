export function Demo() {
  return (
    <div className="relative overflow-hidden bg-[#dce7e4] px-6 py-20 text-[#16302b]">
      <div
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#7bc4b2]/50 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#f0c36a]/45 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-white/40 bg-white/35 p-8 shadow-xl backdrop-blur-xl">
          <p className="text-sm text-[#3f6a60]">Ledger Soft</p>
          <h2 className="mt-3 font-display text-3xl">Painel glass</h2>
          <p className="mt-4 text-[#3f6a60]">
            Vidro fosco sobre um fundo colorido: camadas, não flat único.
          </p>
          <dl className="mt-8 space-y-3 text-sm">
            <div className="flex justify-between border-b border-white/30 pb-2">
              <dt>Saldo</dt>
              <dd className="font-semibold">R$ 18.420</dd>
            </div>
            <div className="flex justify-between border-b border-white/30 pb-2">
              <dt>Rendimento</dt>
              <dd className="font-semibold">+2,4%</dd>
            </div>
          </dl>
        </article>

        <div className="flex flex-col items-start justify-center gap-6 rounded-3xl bg-[#d5e3df] p-8">
          <p className="text-sm text-[#3f6a60]">Neumorphism</p>
          <button
            type="button"
            className="neu-press rounded-2xl bg-[#d5e3df] px-8 py-4 font-medium text-[#16302b]"
          >
            Transferir
          </button>
          <p className="max-w-xs text-sm text-[#3f6a60]">
            Sombras claras e escuras simulam botão em relevo no mesmo tom do fundo.
          </p>
        </div>
      </div>
    </div>
  )
}
