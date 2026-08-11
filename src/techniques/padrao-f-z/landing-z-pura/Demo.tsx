export interface DemoProps {
  brand: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
  proofQuote: string
  proofAuthor: string
  zHint: string
}

export const defaultArgs: DemoProps = {
  brand: 'Estúdio Vetor',
  ctaLabel: 'Ver portfólio',
  imageSrc:
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Composição gráfica abstrata em tons terrosos',
  proofQuote: '"Entregaram a identidade completa em três semanas."',
  proofAuthor: 'Marina Alves, Casa Rúbi',
  zHint: 'Z puro: marca, CTA, diagonal e prova, tudo em uma tela',
}

export function Demo({
  brand = defaultArgs.brand,
  ctaLabel = defaultArgs.ctaLabel,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  proofQuote = defaultArgs.proofQuote,
  proofAuthor = defaultArgs.proofAuthor,
  zHint = defaultArgs.zHint,
}: DemoProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#12100e] text-[#f5f0e8]">
      <div
        className="absolute inset-0"
        style={{ clipPath: 'polygon(100% 0, 100% 55%, 28% 100%, 0 100%, 0 30%)' }}
        aria-hidden
      >
        <img src={imageSrc} alt={imageAlt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#12100e]/40" />
      </div>

      <div className="relative z-10 flex items-start justify-between px-6 py-8 lg:px-14 lg:py-10">
        <p className="text-sm font-semibold uppercase tracking-widest">{brand}</p>
        <button
          type="button"
          className="bg-[#f5f0e8] px-5 py-2.5 text-sm font-medium text-[#12100e]"
        >
          {ctaLabel}
        </button>
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-96px)] flex-col justify-end px-6 pb-10 lg:px-14 lg:pb-14">
        <blockquote className="max-w-sm border-l-2 border-[#f5f0e8]/40 pl-4">
          <p className="text-lg leading-snug">{proofQuote}</p>
          <cite className="mt-2 block text-sm not-italic text-[#f5f0e8]/70">{proofAuthor}</cite>
        </blockquote>
        <p className="mt-6 text-xs uppercase tracking-widest text-[#f5f0e8]/50">{zHint}</p>
      </div>
    </div>
  )
}
