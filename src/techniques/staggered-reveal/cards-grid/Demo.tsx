import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface RevealItem {
  title: string
  body: string
}

export interface DemoProps {
  brand: string
  headline: string
  items: RevealItem[]
  staggerDelayMs: number
}

export const defaultArgs: DemoProps = {
  brand: 'Oficina Forma',
  headline: 'Entrada em sequência',
  items: [
    { title: 'Brief', body: 'Primeiro o contexto.' },
    { title: 'Mood', body: 'Depois a direção visual.' },
    { title: 'Craft', body: 'Por fim a execução.' },
  ],
  staggerDelayMs: 140,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  items = defaultArgs.items,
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
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <div className="bg-[#f1eee8] px-6 py-20 text-[#1b1814]" ref={ref}>
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={item.title}
              className={`rounded-2xl border border-[#ddd6c8] bg-white p-6 transition duration-700 ${
                active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: reduced ? '0ms' : `${index * staggerDelayMs}ms` }}
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-[#6b655c]">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
