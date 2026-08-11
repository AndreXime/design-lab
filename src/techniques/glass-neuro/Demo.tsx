export interface DemoStat {
  label: string
  value: string
}

export interface DemoProps {
  glassBrand: string
  glassTitle: string
  glassBody: string
  stats: DemoStat[]
  neuroLabel: string
  transferLabel: string
  neuroBody: string
}

export const defaultArgs: DemoProps = {
  glassBrand: 'Ledger Soft',
  glassTitle: 'Painel glass',
  glassBody: 'Vidro fosco sobre um fundo colorido: camadas, não flat único.',
  stats: [
    { label: 'Saldo', value: 'R$ 18.420' },
    { label: 'Rendimento', value: '+2,4%' },
  ],
  neuroLabel: 'Neumorphism',
  transferLabel: 'Transferir',
  neuroBody: 'Sombras claras e escuras simulam botão em relevo no mesmo tom do fundo.',
}

export function Demo({
  glassBrand = defaultArgs.glassBrand,
  glassTitle = defaultArgs.glassTitle,
  glassBody = defaultArgs.glassBody,
  stats = defaultArgs.stats,
  neuroLabel = defaultArgs.neuroLabel,
  transferLabel = defaultArgs.transferLabel,
  neuroBody = defaultArgs.neuroBody,
}: DemoProps) {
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
          <p className="text-sm text-[#3f6a60]">{glassBrand}</p>
          <h2 className="mt-3 font-display text-3xl">{glassTitle}</h2>
          <p className="mt-4 text-[#3f6a60]">{glassBody}</p>
          <dl className="mt-8 space-y-3 text-sm">
            {stats.map((stat) => (
              <div key={stat.label} className="flex justify-between border-b border-white/30 pb-2">
                <dt>{stat.label}</dt>
                <dd className="font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <div className="flex flex-col items-start justify-center gap-6 rounded-3xl bg-[#d5e3df] p-8">
          <p className="text-sm text-[#3f6a60]">{neuroLabel}</p>
          <button
            type="button"
            className="neu-press rounded-2xl bg-[#d5e3df] px-8 py-4 font-medium text-[#16302b]"
          >
            {transferLabel}
          </button>
          <p className="max-w-xs text-sm text-[#3f6a60]">{neuroBody}</p>
        </div>
      </div>
    </div>
  )
}
