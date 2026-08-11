export interface NavLink {
  href: string
  label: string
}

export interface PageSection {
  id: string
  title: string
  body: string
}

export interface DemoProps {
  brand: string
  navLinks: NavLink[]
  ctaLabel: string
  heroTitle: string
  heroBody: string
  sections: PageSection[]
}

export const defaultArgs: DemoProps = {
  brand: 'ORBIT',
  navLinks: [
    { href: '#produto', label: 'Produto' },
    { href: '#precos', label: 'Preços' },
    { href: '#sobre', label: 'Sobre' },
  ],
  ctaLabel: 'Começar grátis',
  heroTitle: 'Organize seu time sem fricção',
  heroBody: 'Role a página. No desktop, a navegação flutua como um dock fixo na base da tela.',
  sections: [
    { id: 'produto', title: 'Produto', body: 'Quadros, automações e relatórios em um só lugar.' },
    { id: 'precos', title: 'Preços', body: 'Planos simples que crescem junto com o time.' },
    { id: 'sobre', title: 'Sobre', body: 'Uma equipe pequena construindo ferramentas focadas.' },
  ],
}

export function Demo({
  brand = defaultArgs.brand,
  navLinks = defaultArgs.navLinks,
  ctaLabel = defaultArgs.ctaLabel,
  heroTitle = defaultArgs.heroTitle,
  heroBody = defaultArgs.heroBody,
  sections = defaultArgs.sections,
}: DemoProps) {
  return (
    <div className="relative bg-[#f7f6f3] pb-28 text-[#151312] lg:pb-40">
      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-semibold tracking-wide">{brand}</span>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl">{heroTitle}</h1>
          <p className="mt-4 max-w-xl text-[#57534d]">{heroBody}</p>
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="border-t border-black/10 px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl">{section.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-[#57534d]">{section.body}</p>
          </div>
        </section>
      ))}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-black/10 bg-white p-3 lg:hidden">
        <button type="button" className="w-full bg-[#151312] py-3 text-sm font-medium text-white">
          {ctaLabel}
        </button>
      </div>

      <nav className="fixed inset-x-0 bottom-6 z-20 hidden justify-center lg:flex">
        <div className="flex items-center gap-6 rounded-full border border-black/10 bg-white/95 px-6 py-3 shadow-lg backdrop-blur">
          <span className="text-sm font-semibold">{brand}</span>
          <div className="flex gap-5 text-sm text-[#57534d]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="rounded-full bg-[#151312] px-4 py-2 text-xs font-medium text-white"
          >
            {ctaLabel}
          </button>
        </div>
      </nav>
    </div>
  )
}
