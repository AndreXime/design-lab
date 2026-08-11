import { type ReactNode, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function Reveal({ children, reduced }: { children: ReactNode; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(reduced)

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <div
      ref={ref}
      className={`transition duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      {children}
    </div>
  )
}

export function Demo() {
  const reduced = usePrefersReducedMotion()
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const onScroll = () => {
      const node = layerRef.current
      if (!node) return
      const rect = node.parentElement?.getBoundingClientRect()
      if (!rect) return
      const offset = rect.top * -0.15
      node.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  return (
    <div className="overflow-hidden bg-[#10131a] text-[#e8e6e1]">
      <section className="relative min-h-[70vh] px-6 py-24">
        <div
          ref={layerRef}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#2a3550,transparent_50%),radial-gradient(circle_at_80%_60%,#1d3a34,transparent_45%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#8b93a7]">Estúdio Norte</p>
          <h1 className="mt-4 font-display text-5xl">Narrativa no scroll</h1>
          <p className="mt-4 max-w-lg text-[#a7aebc]">
            Role para ver camadas e revelações. Com reduced motion, tudo aparece estático.
          </p>
        </div>
      </section>

      <section className="space-y-16 px-6 py-24">
        {['Briefing', 'Direção de arte', 'Entrega'].map((step, index) => (
          <Reveal key={step} reduced={reduced}>
            <div className="mx-auto max-w-3xl border-l border-[#3a4254] pl-6">
              <p className="text-xs text-[#8b93a7]">0{index + 1}</p>
              <h2 className="mt-2 font-display text-3xl">{step}</h2>
              <p className="mt-3 max-w-xl text-[#a7aebc]">
                Cada bloco entra com fade e leve deslocamento conforme entra na viewport.
              </p>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  )
}
