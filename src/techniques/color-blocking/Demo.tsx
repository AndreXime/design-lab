export function Demo() {
  return (
    <div>
      <section className="bg-[#1a3a32] px-6 py-24 text-[#e8f5f0]">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.18em] text-[#8fbfb0]">Vale Verde</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Cuidado que respira com você</h2>
          <p className="mt-4 max-w-xl text-[#b7d4c8]">
            Clínica de bem-estar com rituais curtos, luz natural e acompanhamento contínuo.
          </p>
        </div>
      </section>

      <section className="bg-[#f3faf7] px-6 py-24 text-[#1a3a32]">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">O que muda no seu dia</h2>
          <ul className="mt-8 space-y-4 text-[#3d5c54]">
            <li>Sessões de 40 minutos, sem sala de espera lotada.</li>
            <li>Planos semanais enviados no app, sem jargão clínico.</li>
            <li>Espaço quieto: madeira clara, plantas e pouca tela.</li>
          </ul>
        </div>
      </section>

      <section className="bg-[#c45c26] px-6 py-24 text-[#fff8f3]">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">Quem já passou por aqui</h2>
          <p className="mt-4 max-w-xl text-[#ffe8d9]">
            “Saí com o corpo menos tenso e um plano simples para a semana.” — Marina, 34
          </p>
        </div>
      </section>
    </div>
  )
}
