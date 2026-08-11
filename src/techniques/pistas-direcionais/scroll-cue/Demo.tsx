export interface DemoProps {
  eyebrow: string
  headline: string
  description: string
  cueLabel: string
  nextEyebrow: string
  nextTitle: string
  nextBody: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Estúdio Aro · portfólio',
  headline: 'O trabalho fala primeiro',
  description: 'A linha guia o olhar para baixo, direto para os projetos selecionados.',
  cueLabel: 'Ver projetos',
  nextEyebrow: 'Selecionados',
  nextTitle: 'Projetos recentes',
  nextBody: 'Identidade, editorial e sistemas de design entregues nos últimos dois anos.',
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  headline = defaultArgs.headline,
  description = defaultArgs.description,
  cueLabel = defaultArgs.cueLabel,
  nextEyebrow = defaultArgs.nextEyebrow,
  nextTitle = defaultArgs.nextTitle,
  nextBody = defaultArgs.nextBody,
}: DemoProps) {
  return (
    <div className="bg-[#141311] text-[#efe9df]">
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-[#a89a86]">{eyebrow}</p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl sm:text-5xl lg:text-6xl">{headline}</h1>
        <p className="mt-4 max-w-md text-[#bdb2a2]">{description}</p>

        <a
          href="#proximos-projetos"
          className="mt-16 flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-[#c9a15a]"
        >
          <span>{cueLabel}</span>
          <svg className="h-10 w-6 animate-bounce" viewBox="0 0 24 40" fill="none" aria-hidden>
            <title>Seta indicando scroll</title>
            <path d="M12 2 V32" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" />
            <path d="M4 24 L12 34 L20 24" stroke="currentColor" strokeWidth="2" />
          </svg>
        </a>
      </section>

      <section id="proximos-projetos" className="scroll-mt-6 border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-[#a89a86]">{nextEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl">{nextTitle}</h2>
          <p className="mt-4 text-[#bdb2a2]">{nextBody}</p>
        </div>
      </section>
    </div>
  )
}
