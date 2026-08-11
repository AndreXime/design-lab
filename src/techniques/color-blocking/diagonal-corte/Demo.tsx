export interface DemoProps {
  eyebrow: string
  headline: string
  body: string
  featuresTitle: string
  features: string[]
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Vale Verde',
  headline: 'Um corte só, duas ideias',
  body: 'A mensagem fica de um lado. Do outro, a prova em lista curta, sem precisar rolar a página.',
  featuresTitle: 'O que muda no seu dia',
  features: [
    'Sessões de 40 minutos, sem sala de espera lotada.',
    'Planos semanais enviados no app.',
    'Espaço quieto: madeira clara e pouca tela.',
    'Acompanhamento contínuo com o mesmo terapeuta.',
  ],
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  featuresTitle = defaultArgs.featuresTitle,
  features = defaultArgs.features,
}: DemoProps) {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 bg-[#1a3a32] text-[#e8f5f0] lg:min-h-[70vh]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-4 px-6 py-16 lg:px-16 lg:py-24">
          <p className="text-sm uppercase tracking-[0.18em] text-[#8fbfb0]">{eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl">{headline}</h1>
          <p className="max-w-sm text-[#b7d4c8]">{body}</p>
        </div>
        <div className="relative bg-[#e9dcc3] px-6 py-16 text-[#1c1712] lg:-ml-20 lg:px-20 lg:py-24 lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <h2 className="font-display text-2xl sm:text-3xl">{featuresTitle}</h2>
          <ul className="mt-6 space-y-3 text-sm text-[#4a4033]">
            {features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="text-[#8a6f3f]">＋</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
