export function Demo() {
  return (
    <div className="bg-[#f4efe6] text-[#1c1914]">
      <section className="relative left-1/2 w-screen -translate-x-1/2">
        <div className="relative min-h-[78vh] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
            alt="Fachada do hotel Casa Meridiana ao entardecer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#1c1914]/80 via-[#1c1914]/25 to-transparent" />
          <div className="relative mx-auto flex min-h-[78vh] max-w-5xl flex-col justify-end px-6 pb-16 pt-28 text-[#f4efe6]">
            <p className="font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">
              Casa Meridiana
            </p>
            <p className="mt-4 max-w-md text-base text-[#f4efe6]/85 sm:text-lg">
              Noites longas entre pedra, linho e o silêncio do Atlântico.
            </p>
            <a
              href="#quartos"
              className="mt-8 inline-flex w-fit bg-[#f4efe6] px-5 py-3 text-sm font-medium text-[#1c1914] transition hover:bg-white"
            >
              Ver disponibilidade
            </a>
          </div>
        </div>
      </section>

      <section id="quartos" className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-display text-3xl">A grade volta aqui</h2>
        <p className="mt-4 text-[#5a5348] leading-relaxed">
          O hero acima ignora a coluna central e toca as bordas da viewport. Este bloco retoma a
          largura limitada para contrastar o efeito full-bleed.
        </p>
      </section>
    </div>
  )
}
