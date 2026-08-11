export interface DemoProps {
  brand: string
  title: string
  body: string
  ctaLabel: string
}

export const defaultArgs: DemoProps = {
  brand: 'Lumen',
  title: 'Quietude em gotas',
  body: 'Notas de bergamota, cedro e ar limpo. Poucas palavras. Muito espaço.',
  ctaLabel: 'Descobrir',
}

export function Demo({
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
}: DemoProps) {
  return (
    <div className="bg-[#f8f6f2] px-6 py-32 text-[#2a241c]">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="text-xs tracking-[0.35em] uppercase text-[#8a7f70]">{brand}</p>
        <div className="mt-20 h-40 w-16 rounded-full bg-linear-to-b from-[#d4c4a8] to-[#8b7355] shadow-inner" />
        <h1 className="mt-20 font-display text-4xl tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-10 max-w-sm text-[#6e6458] leading-relaxed">{body}</p>
        <button
          type="button"
          className="mt-16 border border-[#2a241c] px-8 py-3 text-sm tracking-wide"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  )
}
