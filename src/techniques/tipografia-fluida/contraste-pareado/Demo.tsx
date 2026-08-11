export interface DemoProps {
  brand: string
  displayWord: string
  displayClamp: string
  captionTitle: string
  captionBody: string
  captionSize: string
}

export const defaultArgs: DemoProps = {
  brand: 'Estúdio Contraste',
  displayWord: 'Escala',
  displayClamp: 'clamp(3rem, 12vw, 9rem)',
  captionTitle: 'Ficha técnica',
  captionBody:
    'Enquanto o título ocupa a tela inteira em escala fluida, a legenda ao lado mantém tamanho fixo e denso. O contraste de peso e escala reforça a hierarquia entre as duas colunas.',
  captionSize: '0.8125rem',
}

export function Demo({
  brand = defaultArgs.brand,
  displayWord = defaultArgs.displayWord,
  displayClamp = defaultArgs.displayClamp,
  captionTitle = defaultArgs.captionTitle,
  captionBody = defaultArgs.captionBody,
  captionSize = defaultArgs.captionSize,
}: DemoProps) {
  return (
    <div className="grid min-h-[70vh] grid-cols-1 bg-[#0f0e0c] text-[#f3efe6] lg:grid-cols-2">
      <div className="flex flex-col items-start justify-center border-b border-white/10 px-6 py-16 lg:border-b-0 lg:border-r lg:px-14">
        <p className="text-sm uppercase tracking-[0.2em] text-[#c4a574]">{brand}</p>
        <h1
          className="mt-4 font-display font-bold leading-[0.9] tracking-tight"
          style={{ fontSize: displayClamp }}
        >
          {displayWord}
        </h1>
      </div>
      <div className="flex flex-col justify-center gap-3 px-6 py-16 lg:px-14">
        <p
          className="font-mono uppercase tracking-[0.15em] text-[#7d7568]"
          style={{ fontSize: captionSize }}
        >
          {captionTitle}
        </p>
        <p
          className="max-w-xs font-mono leading-relaxed text-[#b9b0a0]"
          style={{ fontSize: captionSize }}
        >
          {captionBody}
        </p>
      </div>
    </div>
  )
}
