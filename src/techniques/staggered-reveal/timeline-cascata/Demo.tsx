import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface TimelineStep {
  title: string
  body: string
}

export interface DemoProps {
  brand: string
  headline: string
  steps: TimelineStep[]
  staggerDelayMs: number
}

export const defaultArgs: DemoProps = {
  brand: 'Oficina Forma',
  headline: 'Do brief à entrega',
  steps: [
    { title: 'Brief', body: 'Alinhamento de objetivos e contexto do projeto.' },
    { title: 'Mood', body: 'Direção visual e referências aprovadas com o time.' },
    { title: 'Craft', body: 'Produção e refinamento das peças finais.' },
    { title: 'Entrega', body: 'Handoff completo com arquivos e documentação.' },
  ],
  staggerDelayMs: 160,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  steps = defaultArgs.steps,
  staggerDelayMs = defaultArgs.staggerDelayMs,
}: DemoProps) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(reduced)

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <div className="bg-[#f1eee8] px-6 py-20 text-[#1b1814]" ref={ref}>
      <div className="mx-auto max-w-2xl">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
        <ol className="mt-12 border-l border-[#ddd6c8]">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={`relative pb-10 pl-8 transition duration-700 ${
                active ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: reduced ? '0ms' : `${index * staggerDelayMs}ms` }}
            >
              <span className="absolute -left-1.75 top-1 h-3.5 w-3.5 rounded-full border-2 border-[#f1eee8] bg-[#1b1814]" />
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-[#6b655c]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
