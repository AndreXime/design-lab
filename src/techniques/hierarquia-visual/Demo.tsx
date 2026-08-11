export interface DemoProps {
  eyebrow: string
  title: string
  body: string
  ctaLabel: string
  note: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Norta',
  title: 'Seu dinheiro, em uma tela clara.',
  body: 'Acompanhe saldo, metas e gastos sem planilha. Norta organiza o fluxo financeiro do mês em poucos toques.',
  ctaLabel: 'Abrir conta grátis',
  note: 'Sem cartão no cadastro',
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  title = defaultArgs.title,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
  note = defaultArgs.note,
}: DemoProps) {
  return (
    <div className="bg-[#0b1f1a] px-6 py-24 text-[#e7f2ee]">
      <div className="mx-auto max-w-3xl text-center lg:text-left">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7db8a6]">{eyebrow}</p>
        <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-[#9bb5ab] lg:mx-0">{body}</p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
          <button
            type="button"
            className="bg-[#3ecf9a] px-6 py-3 text-sm font-semibold text-[#062119]"
          >
            {ctaLabel}
          </button>
          <span className="text-sm text-[#6f8f84]">{note}</span>
        </div>
      </div>
    </div>
  )
}
