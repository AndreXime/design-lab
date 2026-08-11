export interface BentoCell {
  title: string
  body: string
  className: string
}

export interface DemoProps {
  brand: string
  title: string
  cells: BentoCell[]
}

export const defaultArgs: DemoProps = {
  brand: 'Orbit',
  title: 'Tudo no mesmo quadro',
  cells: [
    {
      title: 'Inbox unificada',
      body: 'Email, chat e tasks em um fluxo só.',
      className: 'lg:col-span-2 lg:row-span-2 bg-[#1e2a44] text-[#eef2ff]',
    },
    {
      title: 'Foco',
      body: 'Bloqueios de 25 min com silêncio total.',
      className: 'bg-[#eef2ff] text-[#1e2a44]',
    },
    {
      title: 'Automations',
      body: 'Regras simples sem código.',
      className: 'bg-[#d9e2ff] text-[#1e2a44]',
    },
    {
      title: 'Calendário vivo',
      body: 'Arraste blocos e veja conflitos na hora.',
      className: 'lg:col-span-2 bg-[#243552] text-[#eef2ff]',
    },
    {
      title: 'Relatórios',
      body: 'Semana em uma vista.',
      className: 'bg-[#f5f7ff] text-[#1e2a44] border border-[#d5ddf5]',
    },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  cells = defaultArgs.cells,
}: DemoProps) {
  return (
    <div className="bg-[#f7f8fc] px-6 py-16 text-[#1e2a44]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-[#5b6b94]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-4 lg:auto-rows-35">
          {cells.map((cell) => (
            <article key={cell.title} className={`rounded-3xl p-6 ${cell.className}`}>
              <h3 className="text-lg font-semibold">{cell.title}</h3>
              <p className="mt-2 text-sm opacity-80">{cell.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
