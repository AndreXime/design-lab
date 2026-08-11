import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface Scene {
  title: string
  body: string
}

export interface DemoProps {
  brand: string
  description: string
  scenes: Scene[]
}

export const defaultArgs: DemoProps = {
  brand: 'Estúdio Norte',
  description: 'O painel à esquerda acompanha a cena visível enquanto o conteúdo rola à direita.',
  scenes: [
    { title: 'Briefing', body: 'Alinhamos objetivos, público e restrições do projeto.' },
    { title: 'Direção de arte', body: 'Exploramos paletas, tipografia e composição.' },
    { title: 'Produção', body: 'Construção das telas com atenção a microinterações.' },
    { title: 'Entrega', body: 'Handoff documentado e acompanhamento pós-lançamento.' },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  description = defaultArgs.description,
  scenes = defaultArgs.scenes,
}: DemoProps) {
  const reduced = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (reduced) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = sceneRefs.current.indexOf(entry.target as HTMLDivElement)
          if (index >= 0) setActive(index)
        }
      },
      { threshold: 0.5 },
    )
    for (const node of sceneRefs.current) {
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [reduced])

  return (
    <div className="bg-[#10131a] text-[#e8e6e1]">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#8b93a7]">{brand}</p>
          <h2 className="mt-4 font-display text-4xl">{scenes[active]?.title}</h2>
          <p className="mt-4 max-w-xs text-[#a7aebc]">{description}</p>
        </div>

        <div>
          {scenes.map((scene, index) => (
            <div
              key={scene.title}
              ref={(node) => {
                sceneRefs.current[index] = node
              }}
              className="min-h-[60vh] border-b border-white/10 py-16"
            >
              <p className="text-xs text-[#8b93a7]">Cena 0{index + 1}</p>
              <p className="mt-3 max-w-md text-lg text-[#a7aebc]">{scene.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
