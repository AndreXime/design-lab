export interface DemoProps {
  imageSrc: string
  imageAlt: string
  issueLabel: string
  title: string
  chapterLabel: string
  scrollHint: string
}

export const defaultArgs: DemoProps = {
  imageSrc:
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80',
  imageAlt: 'Cadeia de montanhas coberta por névoa ao amanhecer',
  issueLabel: 'Edição 04 · Outono',
  title: 'A linha do horizonte não termina na margem',
  chapterLabel: 'Ensaio fotográfico',
  scrollHint: 'Desça para continuar',
}

export function Demo({
  imageSrc = defaultArgs.imageSrc,
  imageAlt = defaultArgs.imageAlt,
  issueLabel = defaultArgs.issueLabel,
  title = defaultArgs.title,
  chapterLabel = defaultArgs.chapterLabel,
  scrollHint = defaultArgs.scrollHint,
}: DemoProps) {
  return (
    <div className="bg-[#0f0e0c] text-[#f4efe6]">
      <section className="relative left-1/2 w-screen -translate-x-1/2">
        <div className="relative min-h-[78vh] overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0f0e0c]/45" />

          <div className="absolute inset-x-0 top-0 border-b border-white/20 px-6 py-4">
            <p className="text-center text-xs uppercase tracking-[0.22em] text-white/80">
              {issueLabel}
            </p>
          </div>

          <div className="relative mx-auto flex min-h-[78vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
            <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <div className="mt-8 h-px w-16 bg-white/50" />
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/20 px-6 py-4 text-xs uppercase tracking-[0.18em] text-white/75">
            <span>{chapterLabel}</span>
            <span>{scrollHint}</span>
          </div>
        </div>
      </section>
    </div>
  )
}
