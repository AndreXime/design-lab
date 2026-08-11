import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface DemoAction {
  icon: string
  label: string
  active?: boolean
}

export interface DemoProps {
  brand: string
  headline: string
  actions: DemoAction[]
}

export const defaultArgs: DemoProps = {
  brand: 'Pulseboard',
  headline: 'Passe o foco e o rótulo aparece',
  actions: [
    { icon: '↺', label: 'Desfazer' },
    { icon: '✎', label: 'Editar', active: true },
    { icon: '⇧', label: 'Compartilhar' },
    { icon: '⎘', label: 'Duplicar' },
    { icon: '⌫', label: 'Excluir' },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  actions = defaultArgs.actions,
}: DemoProps) {
  const reduced = usePrefersReducedMotion()
  const motion = reduced ? '' : 'transition-all duration-200 ease-out'

  return (
    <div className="bg-[#f4f1ec] px-6 py-16 text-[#1b1a17]">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>
      <div className="mx-auto mt-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#ddd6c8] bg-white p-2 shadow-sm">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className={`group flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${motion} ${
              action.active ? 'bg-accent text-white' : 'text-[#1b1a17] hover:bg-[#f4f1ec]'
            }`}
          >
            <span aria-hidden className="text-lg leading-none">
              {action.icon}
            </span>
            <span
              className={`overflow-hidden whitespace-nowrap ${motion} ${
                action.active
                  ? 'max-w-32 opacity-100'
                  : 'max-w-0 opacity-0 group-hover:max-w-32 group-hover:opacity-100'
              }`}
            >
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
