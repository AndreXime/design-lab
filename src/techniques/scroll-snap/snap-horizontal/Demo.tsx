export interface DemoChapter {
  title: string
  body: string
  bg: string
}

export interface DemoProps {
  eyebrow: string
  chapters: DemoChapter[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Atlas Story · role para os lados',
  chapters: [
    {
      title: 'Capítulo 1',
      body: 'Cada seção ocupa a largura inteira da tela.',
      bg: 'bg-[#1b2e28] text-[#e7f2ec]',
    },
    {
      title: 'Capítulo 2',
      body: 'O scroll horizontal vira uma sequência de atos.',
      bg: 'bg-[#f3efe6] text-[#1b2e28]',
    },
    {
      title: 'Capítulo 3',
      body: 'Ideal para cases e narrativas de produto.',
      bg: 'bg-[#c45c26] text-[#fff8f3]',
    },
  ],
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  chapters = defaultArgs.chapters,
}: DemoProps) {
  return (
    <div className="bg-[#0f1412] px-4 py-10">
      <p className="mb-4 text-center text-xs uppercase tracking-[0.2em] text-[#8fa39a]">
        {eyebrow}
      </p>
      <div className="relative mx-auto max-w-4xl">
        <div className="flex h-[70vh] snap-x snap-mandatory overflow-x-auto rounded-2xl border border-white/10">
          {chapters.map((chapter, index) => (
            <section
              key={chapter.title}
              id={`capitulo-${index + 1}`}
              className={`flex h-full w-full flex-none snap-start flex-col justify-center px-8 py-12 ${chapter.bg}`}
            >
              <h2 className="font-display text-5xl">{chapter.title}</h2>
              <p className="mt-4 max-w-md text-lg opacity-85">{chapter.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2 lg:absolute lg:right-4 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:flex-col">
          {chapters.map((chapter, index) => (
            <a
              key={chapter.title}
              href={`#capitulo-${index + 1}`}
              className="h-2.5 w-2.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/40"
            >
              <span className="sr-only">{chapter.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
