export interface DemoSlide {
  title: string
  body: string
  bg: string
}

export interface DemoProps {
  eyebrow: string
  slides: DemoSlide[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Atlas Story · role dentro da moldura',
  slides: [
    {
      title: 'Descubra',
      body: 'Cada painel ocupa a altura do container e trava no centro.',
      bg: 'bg-[#1b2e28] text-[#e7f2ec]',
    },
    {
      title: 'Explore',
      body: 'O scroll vira sequência de cenas, não uma coluna contínua.',
      bg: 'bg-[#f3efe6] text-[#1b2e28]',
    },
    {
      title: 'Decida',
      body: 'Ideal para storytelling de produto em poucos atos.',
      bg: 'bg-[#c45c26] text-[#fff8f3]',
    },
  ],
}

export function Demo({ eyebrow = defaultArgs.eyebrow, slides = defaultArgs.slides }: DemoProps) {
  return (
    <div className="bg-[#0f1412] px-4 py-10">
      <p className="mb-4 text-center text-xs uppercase tracking-[0.2em] text-[#8fa39a]">
        {eyebrow}
      </p>
      <div className="mx-auto h-[70vh] max-w-4xl snap-y snap-mandatory overflow-y-auto rounded-2xl border border-white/10">
        {slides.map((slide) => (
          <section
            key={slide.title}
            className={`flex h-full snap-start flex-col justify-center px-8 py-12 ${slide.bg}`}
          >
            <h2 className="font-display text-5xl">{slide.title}</h2>
            <p className="mt-4 max-w-md text-lg opacity-85">{slide.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
