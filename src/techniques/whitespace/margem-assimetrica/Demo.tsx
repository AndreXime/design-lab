export interface DemoProps {
  brand: string
  title: string
  body: string
  ctaLabel: string
}

export const defaultArgs: DemoProps = {
  brand: 'Lumen',
  title: 'Espaço como argumento',
  body: 'O texto fica ancorado no canto, cercado de margem. Um único objeto ocupa o canto oposto, sem centralizar nada.',
  ctaLabel: 'Descobrir',
}

export function Demo({
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
}: DemoProps) {
  return (
    <div className="relative min-h-[80vh] bg-[#f8f6f2] px-6 py-16 text-[#2a241c] sm:px-10 lg:min-h-screen lg:px-20 lg:py-20">
      <div className="max-w-sm">
        <p className="text-xs tracking-[0.35em] uppercase text-[#8a7f70]">{brand}</p>
        <h1 className="mt-8 font-display text-4xl tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-6 text-[#6e6458] leading-relaxed">{body}</p>
        <button
          type="button"
          className="mt-10 border border-[#2a241c] px-8 py-3 text-sm tracking-wide"
        >
          {ctaLabel}
        </button>
      </div>
      <div className="mt-16 flex justify-end lg:absolute lg:right-16 lg:bottom-16 lg:mt-0">
        <div className="h-40 w-24 rounded-full bg-linear-to-b from-[#d4c4a8] to-[#8b7355] shadow-inner lg:h-56 lg:w-32" />
      </div>
    </div>
  )
}
