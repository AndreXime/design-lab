export interface DemoProject {
  name: string
  tone: string
}

export interface DemoProps {
  brand: string
  headline: string
  cardSubtitle: string
  projects: DemoProject[]
}

export const defaultArgs: DemoProps = {
  brand: 'Estúdio Quina · projetos',
  headline: 'Deslize no eixo X',
  cardSubtitle: 'Arquitetura de interiores',
  projects: [
    { name: 'Sala Norte', tone: 'from-[#2c3e50] to-[#4ca1af]' },
    { name: 'Casa Íris', tone: 'from-[#3a1c71] to-[#d76d77]' },
    { name: 'Loja Lume', tone: 'from-[#0f2027] to-[#2c5364]' },
    { name: 'Atelier Sol', tone: 'from-[#1d4350] to-[#a43931]' },
    { name: 'Pátio Verde', tone: 'from-[#134e5e] to-[#71b280]' },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  cardSubtitle = defaultArgs.cardSubtitle,
  projects = defaultArgs.projects,
}: DemoProps) {
  return (
    <div className="bg-[#f7f4ef] py-16 text-[#1a1714]">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm text-[#6b655c]">{brand}</p>
        <h2 className="mt-2 font-display text-3xl">{headline}</h2>
      </div>
      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:px-[max(1.5rem,calc((100vw-64rem)/2+1.5rem))]">
        {projects.map((project) => (
          <article
            key={project.name}
            className="w-[78vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-3xl bg-white shadow-sm sm:w-80"
          >
            <div className={`aspect-4/5 bg-linear-to-br ${project.tone}`} />
            <div className="p-5">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="mt-1 text-sm text-[#6b655c]">{cardSubtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
