export interface DemoProps {
  brand: string
  headline: string
  imageSrc: string
  imageAlt: string
  priceLabel: string
  priceValue: string
}

export const defaultArgs: DemoProps = {
  brand: 'Loja Alma',
  headline: 'Três camadas, uma leitura',
  imageSrc:
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Poltrona em ambiente iluminado',
  priceLabel: 'Poltrona Vento',
  priceValue: 'R$ 2.480',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  priceLabel = defaultArgs.priceLabel,
  priceValue = defaultArgs.priceValue,
}: DemoProps) {
  return (
    <div className="bg-[#efe8dc] px-6 py-20 text-[#1d1812]">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-[#8a7f6d]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>

      <div className="relative mx-auto mt-12 max-w-3xl">
        <div
          className="absolute inset-x-6 top-8 h-64 rounded-3xl bg-[#c9bda3] lg:inset-x-16"
          aria-hidden
        />
        <img
          src={imageSrc}
          alt={imageAlt}
          className="relative z-10 aspect-4/3 w-full rounded-2xl object-cover shadow-2xl shadow-black/20"
        />
        <div className="relative z-20 -mt-10 ml-6 w-56 rounded-2xl bg-white p-5 shadow-xl shadow-black/15 lg:ml-12">
          <p className="text-xs uppercase tracking-wide text-[#8a7f6d]">{priceLabel}</p>
          <p className="mt-1 font-display text-2xl">{priceValue}</p>
        </div>
      </div>
    </div>
  )
}
