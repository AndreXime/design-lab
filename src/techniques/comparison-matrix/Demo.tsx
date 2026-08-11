export interface ComparisonRow {
  label: string
  traditional: boolean
  product: boolean
}

export interface DemoProps {
  brand: string
  headline: string
  featureColumnLabel: string
  traditionalColumnLabel: string
  productColumnLabel: string
  rows: ComparisonRow[]
}

export const defaultArgs: DemoProps = {
  brand: 'Ledgerline · comparação',
  headline: 'Planilha vs Ledgerline',
  featureColumnLabel: 'Recurso',
  traditionalColumnLabel: 'Método tradicional',
  productColumnLabel: 'Ledgerline',
  rows: [
    { label: 'Atualização em tempo real', traditional: false, product: true },
    { label: 'Auditoria de mudanças', traditional: false, product: true },
    { label: 'Planilha compartilhada', traditional: true, product: true },
    { label: 'Permissões por papel', traditional: false, product: true },
    { label: 'Exportação CSV', traditional: true, product: true },
  ],
}

interface CellProps {
  ok: boolean
}

function Cell({ ok }: CellProps) {
  return (
    <td className="px-4 py-3 text-center">
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${
          ok ? 'bg-[#d8f3e4] text-accent' : 'bg-[#f0e6e2] text-[#a35b4a]'
        }`}
      >
        {ok ? '✓' : '×'}
      </span>
    </td>
  )
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  featureColumnLabel = defaultArgs.featureColumnLabel,
  traditionalColumnLabel = defaultArgs.traditionalColumnLabel,
  productColumnLabel = defaultArgs.productColumnLabel,
  rows = defaultArgs.rows,
}: DemoProps) {
  return (
    <div className="bg-[#f4f7f5] px-6 py-16 text-[#14201b]">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-[#5d7368]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#d5e0da] bg-white">
          <table className="w-full min-w-md border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#d5e0da] text-left">
                <th className="px-4 py-4 font-medium">{featureColumnLabel}</th>
                <th className="px-4 py-4 text-center font-medium text-[#5d7368]">
                  {traditionalColumnLabel}
                </th>
                <th className="px-4 py-4 text-center font-medium text-accent">
                  {productColumnLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-[#eef3f0] last:border-0">
                  <td className="px-4 py-3">{row.label}</td>
                  <Cell ok={row.traditional} />
                  <Cell ok={row.product} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
