export interface PullQuote {
  text: string
}

export interface DemoProps {
  brand: string
  issueLabel: string
  headline: string
  paragraphs: string[]
  quote: PullQuote
  caption: string
  pageLeft: string
  pageRight: string
}

export const defaultArgs: DemoProps = {
  brand: 'Revista Folha Viva',
  issueLabel: 'Edição 47 · Cidade',
  headline: 'O ritmo da rua às seis da manhã',
  paragraphs: [
    'Antes do primeiro ônibus, a padaria já abriu as portas. O cheiro de pão quente disputa espaço com o vapor do café coado na hora.',
    'Quem cruza a praça nesse horário carrega o mesmo silêncio: passos rápidos, olhos ainda fechados, o dia inteiro pela frente.',
    'É nesse intervalo, entre a noite e o expediente, que a cidade mostra o rosto que ninguém fotografa.',
  ],
  quote: {
    text: '“A cidade muda de personagem a cada hora, mas ninguém troca de roupa.”',
  },
  caption: 'Foto de arquivo, praça central, 1998.',
  pageLeft: '46',
  pageRight: '47',
}

export function Demo({
  brand = defaultArgs.brand,
  issueLabel = defaultArgs.issueLabel,
  headline = defaultArgs.headline,
  paragraphs = defaultArgs.paragraphs,
  quote = defaultArgs.quote,
  caption = defaultArgs.caption,
  pageLeft = defaultArgs.pageLeft,
  pageRight = defaultArgs.pageRight,
}: DemoProps) {
  return (
    <div className="bg-[#faf7f2] px-6 py-16 text-[#1a1410]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-[#8a7a68]">
          {brand} · {issueLabel}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:divide-x lg:divide-[#e4d9c8]">
          <div className="lg:pr-10">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">{headline}</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4a3f34] columns-1 sm:columns-2 sm:gap-8 lg:columns-1">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="break-inside-avoid">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-8 text-right text-xs text-[#8a7a68]">{pageLeft}</p>
          </div>

          <div className="relative lg:pl-10">
            <p className="font-display text-5xl leading-none text-[#d9c4a5] sm:text-6xl">“</p>
            <p className="-mt-6 max-w-xs font-display text-2xl leading-snug sm:text-3xl">
              {quote.text}
            </p>
            <div className="mt-10 h-40 bg-[#1a1410]" />
            <p className="mt-3 text-xs text-[#8a7a68]">{caption}</p>
            <p className="mt-8 text-xs text-[#8a7a68]">{pageRight}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
