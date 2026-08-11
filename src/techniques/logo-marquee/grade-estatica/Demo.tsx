export interface DemoProps {
  eyebrow: string
  title: string
  brands: string[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Equip · times que já usam',
  title: 'Confiança em grade',
  brands: ['Northline', 'Campo', 'Vértice', 'Alba', 'Kite', 'Mesa', 'Órbita', 'Prado'],
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  title = defaultArgs.title,
  brands = defaultArgs.brands,
}: DemoProps) {
  return (
    <div className="bg-[#f3f0ea] py-16 text-[#1c1914]">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-sm text-[#6b655c]">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl">{title}</h2>
      </div>
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#ddd6c8] bg-[#ddd6c8] px-6 sm:grid-cols-4">
        {brands.map((brand) => (
          <div key={brand} className="flex items-center justify-center bg-[#f3f0ea] px-4 py-8">
            <span className="text-lg font-semibold tracking-tight text-[#8a8378]">{brand}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
