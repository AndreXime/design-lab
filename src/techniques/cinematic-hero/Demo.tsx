export interface DemoProps {
  brand: string
  headline: string
  body: string
  videoSrc: string
  posterSrc: string
  ctaLabel: string
  ctaHref: string
}

export const defaultArgs: DemoProps = {
  brand: 'Trilha Norte',
  headline: 'Caminhos em movimento',
  body: 'Vídeo muted em loop atrás. Texto e CTA ficam legíveis pelo véu escuro.',
  videoSrc: 'https://cdn.coverr.co/videos/coverr-aerial-shot-of-a-forest-1584/1080p.mp4',
  posterSrc:
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80',
  ctaLabel: 'Ver roteiros',
  ctaHref: '#roteiros',
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  body = defaultArgs.body,
  videoSrc = defaultArgs.videoSrc,
  posterSrc = defaultArgs.posterSrc,
  ctaLabel = defaultArgs.ctaLabel,
  ctaHref = defaultArgs.ctaHref,
}: DemoProps) {
  return (
    <div className="relative left-1/2 min-h-[75vh] w-screen -translate-x-1/2 overflow-hidden bg-[#0c1014] text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={posterSrc}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/20" />
      <div className="relative mx-auto flex min-h-[75vh] max-w-4xl flex-col justify-end px-6 pb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-white/70">{brand}</p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl">{headline}</h1>
        <p className="mt-4 max-w-lg text-white/80">{body}</p>
        <a
          href={ctaHref}
          className="mt-8 inline-flex w-fit bg-white px-5 py-3 text-sm font-semibold text-[#0c1014]"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}
