import { type FormEvent, useState } from 'react'

export interface DemoProps {
  brand: string
  headline: string
  unlockTitle: string
  emailPlaceholder: string
  submitLabel: string
  unlockedMessage: string
}

export const defaultArgs: DemoProps = {
  brand: 'Framekit',
  headline: 'Editor de layouts em preview',
  unlockTitle: 'Desbloqueie o restante do editor',
  emailPlaceholder: 'seu@email.com',
  submitLabel: 'Liberar preview',
  unlockedMessage: 'Preview completa liberada. Camadas extras e exportação estão visíveis.',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  unlockTitle = defaultArgs.unlockTitle,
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
      <div className="mx-auto max-w-3xl">
        <p className="text-sm text-[#6d6558]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>

        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#e4ddd0] bg-white">
          <div className="space-y-4 p-6">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#e8b4a2]" />
              <span className="h-3 w-3 rounded-full bg-[#e6d089]" />
              <span className="h-3 w-3 rounded-full bg-[#a8d4b5]" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 h-28 rounded-xl bg-[#efe8da]" />
              <div className="h-28 rounded-xl bg-[#dde8e2]" />
            </div>
            <div className="h-16 rounded-xl bg-[#e8efe8]" />
            <div className={`grid grid-cols-2 gap-3 ${unlocked ? '' : 'select-none'}`}>
              <div className="h-24 rounded-xl bg-[#eadfce]" />
              <div className="h-24 rounded-xl bg-[#d7e3ef]" />
            </div>
            {unlocked && <p className="text-sm text-accent">{unlockedMessage}</p>}
          </div>

          {!unlocked && (
            <div className="absolute inset-x-0 bottom-0 h-2/5">
              <div className="absolute inset-0 bg-linear-to-t from-[#faf8f4] via-[#faf8f4]/90 to-transparent backdrop-blur-[2px]" />
              <form onSubmit={onSubmit} className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-sm font-medium">{unlockTitle}</p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    placeholder={emailPlaceholder}
                    className="flex-1 rounded-lg border border-[#d8d0c2] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#1d1a16] px-4 py-2 text-sm font-medium text-white"
                  >
                    {submitLabel}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
