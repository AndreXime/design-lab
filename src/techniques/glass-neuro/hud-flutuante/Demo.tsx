export interface DemoStat {
  label: string
  value: string
}

export interface DemoProps {
  imageSrc: string
  imageAlt: string
  brand: string
  title: string
  body: string
  stats: DemoStat[]
  ctaLabel: string
}

export const defaultArgs: DemoProps = {
  imageSrc:
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Montanhas ao entardecer vistas de um mirante',
  brand: 'Trilha Norta',
  title: 'Sua rota, sempre à vista.',
  body: 'Um HUD leve flutua sobre a paisagem: dados essenciais sem cobrir a foto.',
  stats: [
    { label: 'Altitude', value: '2.140 m' },
    { label: 'Distância', value: '8,4 km' },
    { label: 'Tempo', value: '2h 10min' },
  ],
  ctaLabel: 'Ver rota completa',
}

export function Demo({
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  body = defaultArgs.body,
  stats = defaultArgs.stats,
  ctaLabel = defaultArgs.ctaLabel,
}: DemoProps) {
  return (
    <div className="relative min-h-128 overflow-hidden bg-[#0b1210] text-white">
      <img src={imageSrc} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div
        className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-black/30"
        aria-hidden
      />

      <div className="relative flex min-h-128 flex-col justify-between gap-6 p-6 lg:p-10">
        <div className="rounded-2xl border border-white/25 bg-white/15 px-5 py-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/70">{brand}</p>
          <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-sm text-sm text-white/80">{body}</p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-white/25 bg-white/15 p-4 backdrop-blur-xl">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="text-[10px] uppercase tracking-wide text-white/65">{stat.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="self-start rounded-full border border-white/30 bg-white/20 px-6 py-3 text-sm font-medium backdrop-blur-xl transition hover:bg-white/30 lg:self-end"
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
