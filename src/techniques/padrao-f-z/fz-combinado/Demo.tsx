export interface PracticeWeek {
  label: string
  body: string
}

export interface DemoProps {
  brand: string
  title: string
  ctaLabel: string
  ctaNote: string
  imageSrc: string
  imageAlt: string
  zHint: string
  practiceTitle: string
  practiceWeeks: PracticeWeek[]
  fHint: string
}

export const defaultArgs: DemoProps = {
  brand: 'Curso Prática Visual',
  title: 'Aprenda composição em 6 semanas',
  ctaLabel: 'Garantir vaga',
  ctaNote: 'Turma de setembro · online',
  imageSrc:
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Estúdio com materiais de desenho',
  zHint: 'Trajeto Z no desktop: marca → CTA → mídia',
  practiceTitle: 'O que você pratica',
  practiceWeeks: [
    {
      label: 'Semana 1-2:',
      body: 'contraste, alinhamento e ritmo em layouts reais de landing.',
    },
    {
      label: 'Semana 3-4:',
      body: 'tipografia expressiva sem perder legibilidade em mobile.',
    },
    {
      label: 'Semana 5-6:',
      body: 'crítica em grupo e um case completo no portfólio.',
    },
  ],
  fHint: 'Leitura em F: títulos à esquerda, corpo em linhas longas',
}

export function Demo({
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  ctaLabel = defaultArgs.ctaLabel,
  ctaNote = defaultArgs.ctaNote,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  zHint = defaultArgs.zHint,
  practiceTitle = defaultArgs.practiceTitle,
  practiceWeeks = defaultArgs.practiceWeeks,
  fHint = defaultArgs.fHint,
}: DemoProps) {
  return (
    <div className="bg-[#fffaf3] text-[#1a1410]">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-[#b45309]">{brand}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
          </div>
          <div className="lg:pt-2 lg:text-right">
            <button
              type="button"
              className="bg-[#1a1410] px-5 py-3 text-sm font-medium text-[#fffaf3]"
            >
              {ctaLabel}
            </button>
            <p className="mt-3 text-sm text-[#7a6a5a]">{ctaNote}</p>
          </div>
          <div className="lg:col-span-2">
            <div className="aspect-21/9 overflow-hidden bg-[#e8dcc8]">
              <img src={imageSrc} alt={imageAlt} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs uppercase tracking-widest text-[#9a8774]">{zHint}</p>
      </section>

      <section className="border-t border-[#eadfce] bg-[#fffdf8] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl">{practiceTitle}</h2>
          <div className="mt-8 space-y-6 text-[#4a3f35] leading-relaxed">
            {practiceWeeks.map((week) => (
              <p key={week.label}>
                <strong className="text-[#1a1410]">{week.label}</strong> {week.body}
              </p>
            ))}
          </div>
          <p className="mt-6 text-xs uppercase tracking-widest text-[#9a8774]">{fHint}</p>
        </div>
      </section>
    </div>
  )
}
