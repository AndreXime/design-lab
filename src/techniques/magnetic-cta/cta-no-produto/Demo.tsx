import { type MouseEvent, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface DemoProps {
  brand: string
  headline: string
  body: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
  magneticStrength: number
}

export const defaultArgs: DemoProps = {
  brand: 'Pulse · dashboard',
  headline: 'Veja seus dados ganharem forma',
  body: 'Um painel vivo, atualizado em tempo real, para times que decidem rápido.',
  ctaLabel: 'Testar grátis',
  imageSrc:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Painel de métricas em uma tela de computador',
  magneticStrength: 0.25,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  magneticStrength = defaultArgs.magneticStrength,
}: DemoProps) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function onMove(event: MouseEvent<HTMLButtonElement>) {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    setOffset({ x: x * magneticStrength, y: y * magneticStrength })
  }

  function onLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div className="bg-[#0e1116] px-6 py-20 text-[#e8e6e1]">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm text-[#8b93a7]">{brand}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight">{headline}</h2>
          <p className="mt-4 max-w-sm text-[#8b93a7]">{body}</p>
        </div>

        <div className="relative">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="aspect-4/3 w-full rounded-2xl object-cover shadow-2xl shadow-black/40"
          />
          <button
            ref={ref}
            type="button"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="absolute -bottom-6 -right-4 rounded-full bg-[#f2c14e] px-8 py-4 text-sm font-semibold text-[#1a1408] shadow-xl will-change-transform"
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition: reduced ? undefined : 'transform 120ms ease-out',
            }}
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
