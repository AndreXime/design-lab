import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface DemoCard {
  title: string
  value: string
}

export interface DemoProps {
  brand: string
  headline: string
  cards: DemoCard[]
  ctaLabel: string
}

export const defaultArgs: DemoProps = {
  brand: 'Pulseboard',
  headline: 'Passe o mouse e sinta o feedback',
  cards: [
    { title: 'Campanhas', value: '12 ativas' },
    { title: 'CTR médio', value: '3,8%' },
    { title: 'Orçamento', value: 'R$ 24k' },
  ],
  ctaLabel: 'Criar campanha',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  cards = defaultArgs.cards,
  ctaLabel = defaultArgs.ctaLabel,
}: DemoProps) {
  const reduced = usePrefersReducedMotion()
  const motion = reduced
    ? ''
    : 'transition duration-200 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-[0.98]'

  return (
    <div className="bg-[#f4f1ec] px-6 py-16 text-[#1b1a17]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {cards.map((card) => (
            <button
              key={card.title}
              type="button"
              className={`rounded-2xl border border-[#ddd6c8] bg-white p-6 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${motion}`}
            >
              <span className="text-sm text-[#6b655c]">{card.title}</span>
              <span className="mt-3 block text-2xl font-semibold">{card.value}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`mt-8 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            reduced ? '' : 'transition hover:bg-[#0c574b] active:scale-95'
          }`}
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  )
}
