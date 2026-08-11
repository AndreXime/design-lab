export interface ComparisonPanel {
  name: string
  tagline: string
  features: string[]
  highlighted: boolean
}

export interface DemoProps {
  brand: string
  headline: string
  left: ComparisonPanel
  right: ComparisonPanel
}

export const defaultArgs: DemoProps = {
  brand: 'Ledgerline · comparação',
  headline: 'Planilha vs Ledgerline',
  left: {
    name: 'Planilha',
    tagline: 'O jeito de sempre',
    features: [
      'Atualização manual',
      'Sem histórico de mudanças',
      'Compartilhamento por link',
      'Sem controle por papel',
      'Exportação CSV',
    ],
    highlighted: false,
  },
  right: {
    name: 'Ledgerline',
    tagline: 'Feito para o time',
    features: [
      'Atualização em tempo real',
      'Auditoria completa de mudanças',
      'Planilha compartilhada nativa',
      'Permissões por papel',
      'Exportação CSV',
    ],
    highlighted: true,
  },
}

interface PanelProps {
  panel: ComparisonPanel
}

function Panel({ panel }: PanelProps) {
  return (
    <div
      className={`flex-1 p-8 ${
        panel.highlighted ? 'bg-accent text-white' : 'bg-white text-[#14201b]'
      }`}
    >
      <p className={`text-sm ${panel.highlighted ? 'text-white/70' : 'text-[#5d7368]'}`}>
        {panel.tagline}
      </p>
      <h3 className="mt-1 font-display text-2xl">{panel.name}</h3>
      <ul className="mt-6 space-y-3 text-sm">
        {panel.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span className={panel.highlighted ? 'text-white' : 'text-accent'}>✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  left = defaultArgs.left,
  right = defaultArgs.right,
}: DemoProps) {
  return (
    <div className="bg-[#f4f7f5] px-6 py-16 text-[#14201b]">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm text-[#5d7368]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>
      <div className="relative mx-auto mt-10 flex max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#d5e0da] lg:flex-row">
        <Panel panel={left} />
        <div className="relative flex items-center justify-center bg-[#f4f7f5] py-2 lg:w-0 lg:py-0">
          <span className="rounded-full border border-[#d5e0da] bg-white px-3 py-1 text-xs font-semibold text-[#5d7368] lg:absolute">
            VS
          </span>
        </div>
        <Panel panel={right} />
      </div>
    </div>
  )
}
