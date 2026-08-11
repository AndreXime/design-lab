import { type MouseEvent, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Demo() {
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
    setOffset({ x: x * 0.28, y: y * 0.28 })
  }

  function onLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div className="bg-[#0e1116] px-6 py-24 text-[#e8e6e1]">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-sm text-[#8b93a7]">Pulse · desktop</p>
        <h2 className="mt-3 font-display text-4xl">CTA que responde ao cursor</h2>
        <p className="mt-4 max-w-md text-[#8b93a7]">
          Aproxime o mouse no desktop. Em touch ou reduced motion, o botão fica estático.
        </p>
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
          Começar agora
        </button>
      </div>
    </div>
  )
}
