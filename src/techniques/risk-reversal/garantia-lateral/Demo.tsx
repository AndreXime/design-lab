export interface GuaranteeItem {
  title: string
  body: string
}

export interface DemoProps {
  eyebrow: string
  headline: string
  description: string
  emailLabel: string
  emailPlaceholder: string
  ctaLabel: string
  guarantees: GuaranteeItem[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Sem risco',
  headline: 'Teste com a garantia toda ao seu lado',
  description:
    'Preencha o formulário e comece agora. As garantias ficam visíveis durante toda a decisão.',
  emailLabel: 'Email de trabalho',
  emailPlaceholder: 'voce@empresa.com',
  ctaLabel: 'Começar teste grátis',
  guarantees: [
    { title: '30 dias de garantia', body: 'Reembolso integral, sem perguntas.' },
    { title: 'Cancelamento livre', body: 'Cancele quando quiser, direto no painel.' },
    { title: 'Dados no Brasil', body: 'Conformidade total com a LGPD.' },
    { title: 'Suporte humano', body: 'Resposta em até 2 horas úteis.' },
  ],
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  headline = defaultArgs.headline,
  description = defaultArgs.description,
  emailLabel = defaultArgs.emailLabel,
  emailPlaceholder = defaultArgs.emailPlaceholder,
  ctaLabel = defaultArgs.ctaLabel,
  guarantees = defaultArgs.guarantees,
}: DemoProps) {
  return (
    <div className="bg-[#101820] px-6 py-16 text-[#e8eef4]">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
        <div>
          <p className="text-sm text-[#9ab0c2]">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{headline}</h1>
          <p className="mt-4 max-w-md text-[#9ab0c2]">{description}</p>

          <form className="mt-8 max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}>
            <label className="block text-sm text-[#9ab0c2]" htmlFor="work-email">
              {emailLabel}
            </label>
            <input
              id="work-email"
              type="email"
              required
              placeholder={emailPlaceholder}
              className="w-full border border-white/15 bg-white/5 px-3 py-3 text-[#e8eef4] outline-none focus:ring-2 focus:ring-[#5ee0b5]"
            />
            <button
              type="submit"
              className="w-full bg-[#e8eef4] px-6 py-3 text-sm font-semibold text-[#101820]"
            >
              {ctaLabel}
            </button>
          </form>
        </div>

        <ul className="space-y-4 lg:sticky lg:top-10">
          {guarantees.map((item) => (
            <li key={item.title} className="border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-sm font-semibold tracking-wide">{item.title}</p>
              <p className="mt-1 text-xs text-[#9ab0c2]">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
