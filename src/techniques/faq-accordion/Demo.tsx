import { useState } from 'react'

export interface DemoItem {
  q: string
  a: string
}

export interface DemoProps {
  brand: string
  headline: string
  items: DemoItem[]
  initialOpenIndex: number | null
}

export const defaultArgs: DemoProps = {
  brand: 'Keel · dúvidas',
  headline: 'Pergunte só o necessário',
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
  ],
  initialOpenIndex: 0,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  items = defaultArgs.items,
  initialOpenIndex = defaultArgs.initialOpenIndex,
}: DemoProps) {
  const [open, setOpen] = useState<number | null>(initialOpenIndex)

  return (
    <div className="bg-[#f8f6f1] px-6 py-16 text-[#1c1914]">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
        <div className="mt-10">
          {items.map((item, index) => {
            const isOpen = open === index
            return (
              <div key={item.q} className="border-t border-[#e4ddd0] last:border-b">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="font-medium">{item.q}</span>
                  <span className="text-xl text-[#6b655c]" aria-hidden>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="pb-5 text-sm leading-relaxed text-[#6b655c]">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
