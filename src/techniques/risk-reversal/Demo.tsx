export interface TrustItem {
  title: string
  body: string
}

export interface DemoProps {
  headline: string
  body: string
  ctaLabel: string
  trusts: TrustItem[]
}

export const defaultArgs: DemoProps = {
  headline: 'Comece sem medo do compromisso',
  body: 'Trust strip perto do CTA: o risco fica conosco.',
  ctaLabel: 'Testar por 30 dias',
  trusts: [
    { title: '30 dias', body: 'Reembolso integral' },
    { title: 'LGPD', body: 'Dados no Brasil' },
    { title: 'Criptografia', body: 'Em trânsito e em repouso' },
    { title: 'SOC2', body: 'Controles auditados' },
  ],
}

export function Demo({
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
  trusts = defaultArgs.trusts,
}: DemoProps) {
  return (
    <div className="bg-[#101820] px-6 py-16 text-[#e8eef4]">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl">{headline}</h2>
        <p className="mt-4 text-[#9ab0c2]">{body}</p>
        <button
          type="button"
          className="mt-8 bg-[#e8eef4] px-6 py-3 text-sm font-semibold text-[#101820]"
        >
          {ctaLabel}
        </button>
      </div>
      <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trusts.map((item) => (
          <li key={item.title} className="border border-white/10 bg-white/5 px-4 py-5 text-center">
            <p className="text-sm font-semibold tracking-wide">{item.title}</p>
            <p className="mt-1 text-xs text-[#9ab0c2]">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
