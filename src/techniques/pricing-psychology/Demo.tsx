export interface PricingPlan {
  name: string
  price: string
  features: string[]
  featured: boolean
}

export interface DemoProps {
  brand: string
  headline: string
  plans: PricingPlan[]
  featuredBadge: string
  priceSuffix: string
  ctaLabel: string
}

export const defaultArgs: DemoProps = {
  brand: 'Cobalt · planos',
  headline: 'O meio é o ímã',
  plans: [
    {
      name: 'Solo',
      price: 'R$ 49',
      features: ['1 usuário', '3 projetos', 'Suporte email'],
      featured: false,
    },
    {
      name: 'Studio',
      price: 'R$ 129',
      features: ['5 usuários', 'Projetos ilimitados', 'SSO', 'Prioridade'],
      featured: true,
    },
    {
      name: 'Org',
      price: 'R$ 349',
      features: ['Ilimitado', 'SLA', 'Auditoria', 'CS dedicado'],
      featured: false,
    },
  ],
  featuredBadge: 'Mais popular',
  priceSuffix: '/mês',
  ctaLabel: 'Começar',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  plans = defaultArgs.plans,
  featuredBadge = defaultArgs.featuredBadge,
  priceSuffix = defaultArgs.priceSuffix,
  ctaLabel = defaultArgs.ctaLabel,
}: DemoProps) {
  return (
    <div className="bg-[#f5f7fb] px-6 py-16 text-[#152033]">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-sm text-[#5b6b88]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border bg-white p-6 ${
              plan.featured
                ? 'border-[#2f6fed] shadow-xl shadow-[#2f6fed]/15 lg:-translate-y-3 lg:scale-[1.03]'
                : 'border-[#d9e0ec]'
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#2f6fed] px-3 py-1 text-xs font-semibold text-white">
                {featuredBadge}
              </span>
            )}
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-4 font-display text-4xl">
              {plan.price}
              <span className="text-base font-sans text-[#5b6b88]">{priceSuffix}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-[#5b6b88]">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <button
              type="button"
              className={`mt-8 w-full py-3 text-sm font-semibold ${
                plan.featured ? 'bg-[#2f6fed] text-white' : 'border border-[#152033] text-[#152033]'
              }`}
            >
              {ctaLabel}
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}
