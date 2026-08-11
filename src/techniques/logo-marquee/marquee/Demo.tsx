export interface DemoProps {
  eyebrow: string
  title: string
  brands: string[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Equip · times que já usam',
  title: 'Confiança em movimento',
  brands: ['Northline', 'Campo', 'Vértice', 'Alba', 'Kite', 'Mesa', 'Órbita', 'Prado'],
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  title = defaultArgs.title,
  brands = defaultArgs.brands,
}: DemoProps) {
  const row = [
    ...brands.map((brand) => ({ id: `a-${brand}`, brand })),
    ...brands.map((brand) => ({ id: `b-${brand}`, brand })),
  ]

  return (
    <div className="bg-[#f3f0ea] py-16 text-[#1c1914]">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-sm text-[#6b655c]">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl">{title}</h2>
      </div>
      <div className="relative mt-12 overflow-hidden border-y border-[#ddd6c8] py-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-[#f3f0ea] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-[#f3f0ea] to-transparent" />
        <div className="flex w-max animate-marquee gap-12 px-6">
          {row.map((item) => (
            <span
              key={item.id}
              className="shrink-0 text-xl font-semibold tracking-tight text-[#8a8378]"
            >
              {item.brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
