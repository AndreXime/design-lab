import { useState } from 'react'

export interface PricingColumn {
  name: string
  priceMonthly: string
  priceAnnual: string
  featured: boolean
  included: boolean[]
}

export interface DemoProps {
  brand: string
  headline: string
  monthlyLabel: string
  annualLabel: string
  annualNote: string
  featuredBadge: string
  ctaLabel: string
  features: string[]
  plans: PricingColumn[]
}

export const defaultArgs: DemoProps = {
  brand: 'Cobalt · comparativo',
  headline: 'Compare e escolha em segundos',
  monthlyLabel: 'Mensal',
  annualLabel: 'Anual',
  annualNote: '2 meses grátis',
  featuredBadge: 'Recomendado',
  ctaLabel: 'Começar',
  features: [
    'Usuários inclusos',
    'Projetos ilimitados',
    'SSO',
    'Suporte prioritário',
    'Auditoria e SLA',
  ],
  plans: [
    {
      name: 'Solo',
      priceMonthly: 'R$ 49',
      priceAnnual: 'R$ 39',
      featured: false,
      included: [true, false, false, false, false],
    },
    {
      name: 'Studio',
      priceMonthly: 'R$ 129',
      priceAnnual: 'R$ 99',
      featured: true,
      included: [true, true, true, true, false],
    },
    {
      name: 'Org',
      priceMonthly: 'R$ 349',
      priceAnnual: 'R$ 279',
      featured: false,
      included: [true, true, true, true, true],
    },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  monthlyLabel = defaultArgs.monthlyLabel,
  annualLabel = defaultArgs.annualLabel,
  annualNote = defaultArgs.annualNote,
  featuredBadge = defaultArgs.featuredBadge,
  ctaLabel = defaultArgs.ctaLabel,
  features = defaultArgs.features,
  plans = defaultArgs.plans,
}: DemoProps) {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="bg-[#f5f7fb] px-6 py-16 text-[#152033]">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm text-[#5b6b88]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>

        <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-[#d9e0ec] bg-white p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${!annual ? 'bg-[#152033] text-white' : 'text-[#5b6b88]'}`}
          >
            {monthlyLabel}
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${annual ? 'bg-[#152033] text-white' : 'text-[#5b6b88]'}`}
          >
            {annualLabel} · {annualNote}
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-4xl overflow-x-auto">
        <table className="w-full min-w-140 border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="w-1/3 pb-4 font-normal" />
              {plans.map((plan) => (
                <th key={plan.name} className="pb-4 text-center align-bottom">
                  {plan.featured && (
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#2f6fed]">
                      {featuredBadge}
                    </span>
                  )}
                  <span className="block text-base font-semibold">{plan.name}</span>
                  <span className="mt-1 block font-display text-2xl">
                    {annual ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature, featureIndex) => (
              <tr key={feature} className="border-t border-[#e4e9f2]">
                <td className="py-3 text-[#5b6b88]">{feature}</td>
                {plans.map((plan) => (
                  <td
                    key={plan.name}
                    className={`py-3 text-center ${plan.featured ? 'bg-[#eaf1ff]' : ''}`}
                  >
                    {plan.included[featureIndex] ? (
                      <span className="text-[#2f6fed]">✓</span>
                    ) : (
                      <span className="text-[#c3cbdb]">×</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-[#e4e9f2]">
              <td />
              {plans.map((plan) => (
                <td
                  key={plan.name}
                  className={`py-4 text-center ${plan.featured ? 'bg-[#eaf1ff]' : ''}`}
                >
                  <button
                    type="button"
                    className={`px-4 py-2 text-sm font-semibold ${plan.featured ? 'bg-[#2f6fed] text-white' : 'border border-[#152033] text-[#152033]'}`}
                  >
                    {ctaLabel}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
