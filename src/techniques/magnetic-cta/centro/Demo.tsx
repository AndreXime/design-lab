import { type MouseEvent, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

export interface DemoProps {
  brand: string
  headline: string
  body: string
  ctaLabel: string
  magneticStrength: number
}

export const defaultArgs: DemoProps = {
  brand: 'Pulse · desktop',
  headline: 'CTA que responde ao cursor',
  body: 'Aproxime o mouse no desktop. Em touch ou reduced motion, o botão fica estático.',
  ctaLabel: 'Começar agora',
  magneticStrength: 0.28,
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  ctaLabel = defaultArgs.ctaLabel,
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
    <div className="bg-[#0e1116] px-6 py-24 text-[#e8e6e1]">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-sm text-[#8b93a7]">{brand}</p>
        <h2 className="mt-3 font-display text-4xl">{headline}</h2>
        <p className="mt-4 max-w-md text-[#8b93a7]">{body}</p>
        <button
          ref={ref}
          type="button"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="mt-12 rounded-full bg-[#f2c14e] px-10 py-4 text-sm font-semibold text-[#1a1408] will-change-transform"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: reduced ? undefined : 'transform 120ms ease-out',
          }}
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  )
}
