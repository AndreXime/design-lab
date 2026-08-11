import { useState } from 'react'

export interface DemoItem {
  q: string
  a: string
}

export interface DemoProps {
  brand: string
  headline: string
  items: DemoItem[]
  initialIndex: number
}

export const defaultArgs: DemoProps = {
  brand: 'Keel · dúvidas',
  headline: 'Encontre sua pergunta',
  items: [
    {
      q: 'Posso cancelar quando quiser?',
      a: 'Sim. O plano é mensal e o cancelamento vale no próximo ciclo, sem multa.',
    },
    {
      q: 'Há trial?',
      a: '14 dias com todos os recursos do Studio. Cartão só na conversão.',
    },
    {
      q: 'Funciona offline?',
      a: 'Leitura e rascunhos ficam locais; sincronização ocorre quando a rede volta.',
    },
    {
      q: 'Dá para importar dados de outra ferramenta?',
      a: 'Sim, aceitamos CSV e integrações diretas com as duas plataformas mais usadas do mercado.',
    },
  ],
  initialIndex: 0,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  items = defaultArgs.items,
  initialIndex = defaultArgs.initialIndex,
}: DemoProps) {
  const [active, setActive] = useState(initialIndex)
  const current = items[active] ?? items[0]

  return (
    <div className="bg-[#f8f6f1] px-6 py-16 text-[#1c1914]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-12">
          <nav className="flex flex-col gap-1 lg:sticky lg:top-6 lg:w-72 lg:shrink-0 lg:self-start">
            {items.map((item, index) => (
              <button
                key={item.q}
                type="button"
                onClick={() => setActive(index)}
                className={`rounded-lg px-4 py-3 text-left text-sm ${
                  active === index
                    ? 'bg-[#1c1914] text-[#f8f6f1]'
                    : 'text-[#4a453c] hover:bg-[#efe9db]'
                }`}
              >
                {item.q}
              </button>
            ))}
          </nav>

          <div className="border-t border-[#e4ddd0] pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <h3 className="font-display text-2xl">{current.q}</h3>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#6b655c]">{current.a}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
