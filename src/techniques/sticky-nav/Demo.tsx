const products = [
  { name: 'Runner Peak', price: 'R$ 649' },
  { name: 'Court Low', price: 'R$ 529' },
  { name: 'Trail Soft', price: 'R$ 719' },
  { name: 'City Slip', price: 'R$ 489' },
  { name: 'Studio Knit', price: 'R$ 599' },
  { name: 'Night Foam', price: 'R$ 679' },
]

export function Demo() {
  return (
    <div className="relative bg-[#f2f2f0] text-[#121212] pb-24 lg:pb-0">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-black/10 bg-[#f2f2f0]/95 px-4 py-3 backdrop-blur sm:px-6">
        <span className="text-sm font-semibold tracking-wide">PACE</span>
        <nav className="hidden gap-6 text-sm text-[#555] lg:flex">
          <a href="#catalogo">Catálogo</a>
          <a href="#sobre">Sobre</a>
        </nav>
        <button
          type="button"
          className="hidden bg-[#121212] px-4 py-2 text-xs font-medium text-white lg:inline-flex"
        >
          Comprar agora
        </button>
      </header>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl">Tênis feitos para quilômetros</h1>
          <p className="mt-4 max-w-xl text-[#555]">
            Role o catálogo. O header fica no topo; no mobile, o CTA acompanha no rodapé.
          </p>
        </div>
      </section>

      <section
        id="catalogo"
        className="mx-auto grid max-w-4xl grid-cols-1 gap-6 px-6 pb-16 sm:grid-cols-2"
      >
        {products.map((product) => (
          <article key={product.name} className="border border-black/10 bg-white p-6">
            <div className="mb-6 aspect-4/3 bg-linear-to-br from-[#ddd] to-[#bbb]" />
            <h3 className="font-medium">{product.name}</h3>
            <p className="mt-1 text-sm text-[#666]">{product.price}</p>
          </article>
        ))}
      </section>

      <section id="sobre" className="border-t border-black/10 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl">Sobre a Pace</h2>
          <p className="mt-4 max-w-2xl text-[#555] leading-relaxed">
            Espuma responsiva, cabedal respirável e sola que agarra asfalto molhado. Conteúdo extra
            só para alongar o scroll e mostrar o sticky em ação.
          </p>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-black/10 bg-white p-3 lg:hidden">
        <button type="button" className="w-full bg-[#121212] py-3 text-sm font-medium text-white">
          Comprar agora
        </button>
      </div>
    </div>
  )
}
