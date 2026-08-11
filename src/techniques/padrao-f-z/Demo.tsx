export function Demo() {
  return (
    <div className="bg-[#fffaf3] text-[#1a1410]">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-[#b45309]">Curso Prática Visual</p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Aprenda composição em 6 semanas
            </h1>
          </div>
          <div className="lg:pt-2 lg:text-right">
            <button
              type="button"
              className="bg-[#1a1410] px-5 py-3 text-sm font-medium text-[#fffaf3]"
            >
              Garantir vaga
            </button>
            <p className="mt-3 text-sm text-[#7a6a5a]">Turma de setembro · online</p>
          </div>
          <div className="lg:col-span-2">
            <div className="aspect-21/9 overflow-hidden bg-[#e8dcc8]">
              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=80"
                alt="Estúdio com materiais de desenho"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs uppercase tracking-widest text-[#9a8774]">
          Trajeto Z no desktop: marca → CTA → mídia
        </p>
      </section>

      <section className="border-t border-[#eadfce] bg-[#fffdf8] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl">O que você pratica</h2>
          <div className="mt-8 space-y-6 text-[#4a3f35] leading-relaxed">
            <p>
              <strong className="text-[#1a1410]">Semana 1–2:</strong> contraste, alinhamento e ritmo
              em layouts reais de landing.
            </p>
            <p>
              <strong className="text-[#1a1410]">Semana 3–4:</strong> tipografia expressiva sem
              perder legibilidade em mobile.
            </p>
            <p>
              <strong className="text-[#1a1410]">Semana 5–6:</strong> crítica em grupo e um case
              completo no portfólio.
            </p>
          </div>
          <p className="mt-6 text-xs uppercase tracking-widest text-[#9a8774]">
            Leitura em F: títulos à esquerda, corpo em linhas longas
          </p>
        </div>
      </section>
    </div>
  )
}
