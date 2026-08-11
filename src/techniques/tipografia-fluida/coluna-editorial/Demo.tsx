export interface DemoProps {
  brand: string
  headline: string
  body: string
  formulaNote: string
  headlineClamp: string
  bodyClamp: string
}

export const defaultArgs: DemoProps = {
  brand: 'Editorial Serra',
  headline: 'Tipografia que respira com a tela',
  body: 'O título usa escala fluida. O corpo cresce com mais contenção. Redimensione a janela: a hierarquia permanece, sem saltos bruscos de breakpoint.',
  formulaNote: 'clamp(2.5rem, 8vw, 6.5rem) · clamp(1rem, 2.2vw, 1.35rem)',
  headlineClamp: 'clamp(2.5rem, 8vw, 6.5rem)',
  bodyClamp: 'clamp(1rem, 2.2vw, 1.35rem)',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  formulaNote = defaultArgs.formulaNote,
  headlineClamp = defaultArgs.headlineClamp,
  bodyClamp = defaultArgs.bodyClamp,
}: DemoProps) {
  return (
    <div className="bg-[#12110f] px-6 py-20 text-[#f3efe6]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm tracking-[0.2em] uppercase text-[#c4a574]">{brand}</p>
        <h1
          className="mt-6 font-display font-bold leading-[0.95] tracking-tight"
          style={{ fontSize: headlineClamp }}
        >
          {headline}
        </h1>
        <p
          className="mt-8 max-w-2xl text-[#b9b0a0] leading-relaxed"
          style={{ fontSize: bodyClamp }}
        >
          {body}
        </p>
        <p className="mt-10 font-mono text-xs text-[#7d7568]">{formulaNote}</p>
      </div>
    </div>
  )
}
