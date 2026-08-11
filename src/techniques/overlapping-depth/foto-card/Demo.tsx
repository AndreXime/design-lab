export interface DemoProps {
  brand: string
  headline: string
  imageSrc: string
  imageAlt: string
  cardTitle: string
  cardBody: string
}

export const defaultArgs: DemoProps = {
  brand: 'Loja Alma',
  headline: 'Objetos que atravessam a dobra',
  imageSrc:
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Sofá em ambiente minimalista',
  cardTitle: 'Camada sobre camada',
  cardBody:
    'A foto sobe sobre o bloco escuro. O cartão de texto invade a mídia. Profundidade sem depender de cards genéricos em toda a página.',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  cardTitle = defaultArgs.cardTitle,
  cardBody = defaultArgs.cardBody,
}: DemoProps) {
  return (
    <div className="bg-[#efe8dc] text-[#1d1812]">
      <section className="bg-[#2a2118] px-6 pb-28 pt-16 text-[#f4ebe0]">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm text-[#c4a888]">{brand}</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">{headline}</h2>
        </div>
      </section>

      <section className="relative z-10 -mt-20 px-6 pb-20">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="aspect-4/3 w-full rounded-2xl object-cover shadow-2xl shadow-black/25"
          />
          <div className="rounded-2xl bg-white p-8 shadow-xl shadow-black/10 lg:-mb-8 lg:-ml-10">
            <h3 className="font-display text-2xl">{cardTitle}</h3>
            <p className="mt-3 text-[#6b6258] leading-relaxed">{cardBody}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
