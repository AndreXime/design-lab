export interface DemoProps {
  eyebrow: string
  title: string
  body: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Studio Lumen',
  title: 'A imagem lidera. O texto acompanha.',
  body: 'Dois terços da tela pertencem à fotografia. A coluna estreita à direita fica fixa enquanto o olhar percorre a imagem.',
  ctaLabel: 'Ver coleção',
  imageSrc:
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Ambiente interno com luz natural e mobiliário minimalista',
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  title = defaultArgs.title,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
}: DemoProps) {
  return (
    <div className="grid min-h-[70vh] grid-cols-1 lg:grid-cols-3">
      <div className="relative min-h-[45vh] bg-[#0b0b0b] lg:col-span-2 lg:min-h-full">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-95"
        />
      </div>
      <div className="flex flex-col justify-center bg-[#f5f3ef] px-8 py-16 text-[#1c1a17] lg:sticky lg:top-0 lg:h-screen lg:px-10">
        <p className="text-sm uppercase tracking-[0.18em] text-[#9a8f7d]">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-5 text-[#5c554a]">{body}</p>
        <button
          type="button"
          className="mt-8 w-fit bg-[#1c1a17] px-5 py-3 text-sm font-semibold text-[#f5f3ef]"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  )
}
