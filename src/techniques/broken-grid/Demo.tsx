export function Demo() {
  return (
    <div className="bg-[#faf7f2] px-6 py-16 text-[#1a1410]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-[#8a7a68]">Revista Folha Viva</p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">Grade quebrada de propósito</h2>

        <div className="mt-12 grid grid-cols-6 gap-4 lg:gap-6">
          <article className="col-span-6 bg-[#1a1410] p-8 text-[#faf7f2] lg:col-span-3 lg:row-span-2 lg:min-h-90">
            <h3 className="font-display text-3xl">Capa</h3>
            <p className="mt-4 max-w-sm text-[#cfc4b5]">
              Bloco dominante. Os demais orbitam com offsets e alturas diferentes.
            </p>
          </article>
          <article className="col-span-6 border border-[#e4d9c8] bg-white p-6 lg:col-span-2 lg:col-start-5 lg:mt-10">
            <h3 className="font-semibold">Ensaio</h3>
            <p className="mt-2 text-sm text-[#6b5f52]">Tipografia e rua.</p>
          </article>
          <article className="col-span-3 bg-[#d9c4a5] p-6 lg:col-span-2 lg:col-start-4">
            <h3 className="font-semibold">Retrato</h3>
            <p className="mt-2 text-sm">Luz dura, tarde.</p>
          </article>
          <article className="col-span-3 border border-[#e4d9c8] p-6 lg:col-span-1 lg:col-start-6 lg:mt-16">
            <h3 className="text-sm font-semibold">Nota</h3>
            <p className="mt-2 text-xs text-[#6b5f52]">Curta.</p>
          </article>
        </div>
      </div>
    </div>
  )
}
