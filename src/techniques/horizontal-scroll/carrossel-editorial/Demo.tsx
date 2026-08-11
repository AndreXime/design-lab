export interface DemoStory {
  title: string
  tag: string
  imageSrc: string
}

export interface DemoProps {
  brand: string
  headline: string
  stories: DemoStory[]
}

export const defaultArgs: DemoProps = {
  brand: 'Revista Campo · edição 14',
  headline: 'Faixa editorial',
  stories: [
    {
      title: 'O vinhedo depois da chuva',
      tag: 'Vale do Rio',
      imageSrc:
        'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Manhã na cooperativa',
      tag: 'Serra Alta',
      imageSrc:
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Colheita em silêncio',
      tag: 'Terra Roxa',
      imageSrc:
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Fim de tarde no galpão',
      tag: 'Fazenda Lume',
      imageSrc:
        'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80',
    },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  stories = defaultArgs.stories,
}: DemoProps) {
  return (
    <div className="bg-[#141210] py-16 text-[#f4ede1]">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm text-[#a89a86]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>
      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:justify-center lg:px-[max(1.5rem,calc((100vw-64rem)/2+1.5rem))]">
        {stories.map((story) => (
          <article
            key={story.title}
            className="relative aspect-4/3 w-[85vw] max-w-lg shrink-0 snap-center overflow-hidden rounded-2xl sm:w-96"
          >
            <img
              src={story.imageSrc}
              alt={story.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="text-xs uppercase tracking-[0.2em] text-white/70">{story.tag}</span>
              <h3 className="mt-1 font-display text-xl text-white">{story.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
