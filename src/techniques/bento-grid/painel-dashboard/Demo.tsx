export interface NavItem {
  label: string
  active: boolean
}

export interface BentoTile {
  title: string
  body: string
  className: string
}

export interface DemoProps {
  brand: string
  title: string
  navItems: NavItem[]
  tiles: BentoTile[]
}

export const defaultArgs: DemoProps = {
  brand: 'Orbit',
  title: 'Painel do dia',
  navItems: [
    { label: 'Visão geral', active: true },
    { label: 'Inbox', active: false },
    { label: 'Calendário', active: false },
    { label: 'Automations', active: false },
    { label: 'Relatórios', active: false },
  ],
  tiles: [
    {
      title: 'Foco de hoje',
      body: '3 blocos de 25 min, revisão às 16h.',
      className: 'lg:col-span-2 lg:row-span-2 bg-[#1e2a44] text-[#eef2ff]',
    },
    {
      title: 'Mensagens',
      body: '4 novas, 1 urgente.',
      className: 'bg-[#eef2ff] text-[#1e2a44]',
    },
    {
      title: 'Tarefas',
      body: '6 pendentes essa semana.',
      className: 'bg-[#d9e2ff] text-[#1e2a44]',
    },
    {
      title: 'Próxima reunião',
      body: 'Sync de produto em 40 min.',
      className: 'lg:col-span-2 bg-[#243552] text-[#eef2ff]',
    },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  title = defaultArgs.title,
  navItems = defaultArgs.navItems,
  tiles = defaultArgs.tiles,
}: DemoProps) {
  return (
    <div className="flex flex-col bg-[#f7f8fc] text-[#1e2a44] lg:min-h-[70vh] lg:flex-row">
      <aside className="border-b border-[#e2e6f5] px-6 py-6 lg:w-56 lg:shrink-0 lg:border-b-0 lg:border-r lg:py-10 lg:sticky lg:top-0 lg:self-start">
        <p className="font-display text-lg">{brand}</p>
        <nav className="mt-6 flex gap-4 overflow-x-auto text-sm lg:mt-8 lg:flex-col lg:gap-1 lg:overflow-visible">
          {navItems.map((item) => (
            <span
              key={item.label}
              className={`whitespace-nowrap px-3 py-2 lg:rounded-lg ${
                item.active ? 'bg-[#1e2a44] text-white' : 'text-[#5b6b94]'
              }`}
            >
              {item.label}
            </span>
          ))}
        </nav>
      </aside>
      <main className="flex-1 px-6 py-10 lg:px-10 lg:py-14">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:auto-rows-35">
          {tiles.map((tile) => (
            <article key={tile.title} className={`rounded-3xl p-6 ${tile.className}`}>
              <h3 className="text-lg font-semibold">{tile.title}</h3>
              <p className="mt-2 text-sm opacity-80">{tile.body}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
