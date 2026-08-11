export interface DemoMetric {
  value: string
  label: string
}

export interface DemoProps {
  eyebrow: string
  title: string
  metrics: DemoMetric[]
  quote: string
  quoteAuthor: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Norta · desde 2019',
  title: 'Clareza financeira em uma tela.',
  metrics: [
    { value: '48 mil', label: 'contas abertas' },
    { value: '4,8', label: 'nota nas lojas' },
    { value: 'R$ 0', label: 'taxa de manutenção' },
  ],
  quote: 'Troquei três apps por um só. Finalmente entendo para onde vai meu dinheiro.',
  quoteAuthor: 'Marina, cliente desde 2022',
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  title = defaultArgs.title,
  metrics = defaultArgs.metrics,
  quote = defaultArgs.quote,
  quoteAuthor = defaultArgs.quoteAuthor,
}: DemoProps) {
  return (
    <div className="bg-[#0b1f1a] px-6 py-24 text-[#e7f2ee]">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7db8a6]">{eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">
            {title}
          </h1>
        </div>

        <div className="flex flex-col gap-8 border-t border-[#1f3d34] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-display text-3xl text-[#3ecf9a]">{metric.value}</dt>
                <dd className="mt-1 text-sm text-[#9bb5ab]">{metric.label}</dd>
              </div>
            ))}
          </dl>
          <blockquote className="border-l-2 border-[#3ecf9a] pl-4 text-sm text-[#c7d9d2]">
            <p>&ldquo;{quote}&rdquo;</p>
            <footer className="mt-2 text-[#7db8a6]">{quoteAuthor}</footer>
          </blockquote>
        </div>
      </div>
    </div>
  )
}
