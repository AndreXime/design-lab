import { type FormEvent, useState } from 'react'

export interface DemoProps {
  brand: string
  headline: string
  paragraphs: string[]
  unlockTitle: string
  unlockBody: string
  emailPlaceholder: string
  submitLabel: string
  unlockedMessage: string
}

export const defaultArgs: DemoProps = {
  brand: 'Estúdio Cinza',
  headline: 'Como redesenhamos o checkout e ganhamos 12% de conversão',
  paragraphs: [
    'O time de produto notou queda de conversão logo após o carrinho. A hipótese inicial era preço, mas os dados mostravam outra coisa.',
    'Gravações de sessão revelaram que o formulário de endereço pedia informação demais antes de mostrar o frete.',
    'Reduzimos o formulário para três campos e movemos o cálculo de frete para o topo da página.',
    'Depois de duas semanas em produção, a taxa de finalização subiu de forma consistente em todos os dispositivos.',
  ],
  unlockTitle: 'Continue lendo o case completo',
  unlockBody: 'Deixe seu email para liberar o restante do artigo, com os números e o protótipo.',
  emailPlaceholder: 'seu@email.com',
  submitLabel: 'Liberar artigo',
  unlockedMessage: 'Artigo completo liberado. Role para ver os números e o protótipo final.',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  paragraphs = defaultArgs.paragraphs,
  unlockTitle = defaultArgs.unlockTitle,
  unlockBody = defaultArgs.unlockBody,
  emailPlaceholder = defaultArgs.emailPlaceholder,
  submitLabel = defaultArgs.submitLabel,
  unlockedMessage = defaultArgs.unlockedMessage,
}: DemoProps) {
  const [unlocked, setUnlocked] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setUnlocked(true)
  }

  return (
    <div className="bg-[#faf8f4] px-6 py-16 text-[#1d1a16]">
      <div className="relative mx-auto max-w-2xl">
        <p className="text-sm text-[#6d6558]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl leading-tight">{headline}</h2>

        <div className="relative mt-8 space-y-4 text-sm leading-relaxed text-[#4a453c]">
          {paragraphs.map((paragraph, index) => {
            const isVeiled = !unlocked && index >= paragraphs.length - 2
            return (
              <p key={paragraph} className={isVeiled ? 'blur-[3px] select-none' : undefined}>
                {paragraph}
              </p>
            )
          })}
          {!unlocked && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#faf8f4] to-transparent" />
          )}
        </div>

        {!unlocked && (
          <form
            onSubmit={onSubmit}
            className="relative -mt-6 rounded-2xl border border-[#e4ddd0] bg-white p-6 text-center shadow-sm"
          >
            <p className="font-medium">{unlockTitle}</p>
            <p className="mt-1 text-sm text-[#6d6558]">{unlockBody}</p>
            <div className="mx-auto mt-4 flex max-w-sm flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder={emailPlaceholder}
                className="flex-1 rounded-lg border border-[#d8d0c2] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#1d1a16] px-4 py-2 text-sm font-medium text-white"
              >
                {submitLabel}
              </button>
            </div>
          </form>
        )}
        {unlocked && <p className="mt-6 text-sm text-accent">{unlockedMessage}</p>}
      </div>
    </div>
  )
}
