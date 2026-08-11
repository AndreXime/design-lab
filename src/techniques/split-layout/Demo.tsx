export interface DemoProps {
  eyebrow: string
  title: string
  body: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Harbor CRM',
  title: 'Pipeline limpo. Time alinhado.',
  body: 'Metade esquerda carrega a mensagem. A direita prova o produto sem competir pelo mesmo espaço.',
  ctaLabel: 'Agendar demo',
  imageSrc:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
  imageAlt: 'Dashboard com gráficos de vendas',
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
    <div className="grid min-h-[70vh] grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-[#12263a] px-8 py-16 text-[#e8eef5] lg:px-14">
        <p className="text-sm uppercase tracking-[0.18em] text-[#7eb0d4]">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-md text-[#9db4c9]">{body}</p>
        <button
          type="button"
          className="mt-8 w-fit bg-[#e8eef5] px-5 py-3 text-sm font-semibold text-[#12263a]"
        >
          {ctaLabel}
        </button>
      </div>
      <div className="relative min-h-[40vh] bg-[#0b1622] lg:min-h-full">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
      </div>
    </div>
  )
}
