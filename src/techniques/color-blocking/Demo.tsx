export interface DemoProps {
  eyebrow: string
  introTitle: string
  introBody: string
  featuresTitle: string
  features: string[]
  testimonialTitle: string
  testimonialBody: string
}

export const defaultArgs: DemoProps = {
  eyebrow: 'Vale Verde',
  introTitle: 'Cuidado que respira com você',
  introBody: 'Clínica de bem-estar com rituais curtos, luz natural e acompanhamento contínuo.',
  featuresTitle: 'O que muda no seu dia',
  features: [
    'Sessões de 40 minutos, sem sala de espera lotada.',
    'Planos semanais enviados no app, sem jargão clínico.',
    'Espaço quieto: madeira clara, plantas e pouca tela.',
  ],
  testimonialTitle: 'Quem já passou por aqui',
  testimonialBody: '“Saí com o corpo menos tenso e um plano simples para a semana.” — Marina, 34',
}

export function Demo({
  eyebrow = defaultArgs.eyebrow,
  introTitle = defaultArgs.introTitle,
  introBody = defaultArgs.introBody,
  featuresTitle = defaultArgs.featuresTitle,
  features = defaultArgs.features,
  testimonialTitle = defaultArgs.testimonialTitle,
  testimonialBody = defaultArgs.testimonialBody,
}: DemoProps) {
  return (
    <div>
      <section className="bg-[#1a3a32] px-6 py-24 text-[#e8f5f0]">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.18em] text-[#8fbfb0]">{eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">{introTitle}</h2>
          <p className="mt-4 max-w-xl text-[#b7d4c8]">{introBody}</p>
        </div>
      </section>

      <section className="bg-[#f3faf7] px-6 py-24 text-[#1a3a32]">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">{featuresTitle}</h2>
          <ul className="mt-8 space-y-4 text-[#3d5c54]">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#c45c26] px-6 py-24 text-[#fff8f3]">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">{testimonialTitle}</h2>
          <p className="mt-4 max-w-xl text-[#ffe8d9]">{testimonialBody}</p>
        </div>
      </section>
    </div>
  )
}
