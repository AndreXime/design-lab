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
  headline: 'A trilha começa aqui',
  body: 'Coluna estática com a mensagem. O vídeo fica contido no painel ao lado, sem tomar a tela inteira.',
  videoSrc: 'https://videos.pexels.com/video-files/855564/855564-hd_1920_1080_24fps.mp4',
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
    <div className="relative left-1/2 grid min-h-[75vh] w-screen -translate-x-1/2 grid-cols-1 bg-[#0c1014] text-white lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-16 lg:px-14">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">{brand}</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">{headline}</h1>
        <p className="mt-4 max-w-md text-white/70">{body}</p>
        <a
          href={ctaHref}
          className="mt-8 inline-flex w-fit bg-white px-5 py-3 text-sm font-semibold text-[#0c1014]"
        >
          {ctaLabel}
        </a>
      </div>
      <div className="relative min-h-[45vh] overflow-hidden lg:min-h-full">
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
        <div className="absolute inset-0 bg-linear-to-l from-transparent via-transparent to-[#0c1014]/40" />
      </div>
    </div>
  )
}
