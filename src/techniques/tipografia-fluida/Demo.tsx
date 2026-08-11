export function Demo() {
  return (
    <div className="bg-[#12110f] px-6 py-20 text-[#f3efe6]">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm tracking-[0.2em] uppercase text-[#c4a574]">Editorial Serra</p>
        <h1
          className="mt-6 font-display font-bold leading-[0.95] tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 6.5rem)' }}
        >
          Tipografia que respira com a tela
        </h1>
        <p
          className="mt-8 max-w-2xl text-[#b9b0a0] leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 2.2vw, 1.35rem)' }}
        >
          O título usa escala fluida. O corpo cresce com mais contenção. Redimensione a janela: a
          hierarquia permanece, sem saltos bruscos de breakpoint.
        </p>
        <p className="mt-10 font-mono text-xs text-[#7d7568]">
          clamp(2.5rem, 8vw, 6.5rem) · clamp(1rem, 2.2vw, 1.35rem)
        </p>
      </div>
    </div>
  )
}
