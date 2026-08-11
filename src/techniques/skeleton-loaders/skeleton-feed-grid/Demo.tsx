import { useEffect, useState } from 'react'

export interface DemoPost {
  title: string
  author: string
  time: string
  tall: boolean
}

export interface DemoProps {
  brand: string
  headline: string
  reloadLabel: string
  posts: DemoPost[]
  loadingDurationMs: number
}

export const defaultArgs: DemoProps = {
  brand: 'Feed · Leaf',
  headline: 'Mosaico em carregamento',
  reloadLabel: 'Simular reload',
  posts: [
    { title: 'Como medir retenção sem vaidade', author: 'Ana Ruiz', time: '4 min', tall: true },
    { title: 'Checklist de handoff design → eng', author: 'Leo Prado', time: '6 min', tall: false },
    { title: 'Por que whitespace vende', author: 'Mia Costa', time: '3 min', tall: false },
    {
      title: 'Grade ou lista: quando usar cada uma',
      author: 'Rui Tanaka',
      time: '5 min',
      tall: true,
    },
  ],
  loadingDurationMs: 1200,
}

function SkeletonTile({ tall }: { tall: boolean }) {
  return (
    <div
      className={`rounded-2xl border border-[#e4e0d8] bg-white p-5 ${tall ? 'lg:row-span-2' : ''}`}
    >
      <div className="h-4 w-2/3 animate-pulse rounded bg-[#e8e4dc]" />
      <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-[#ebe7df]" />
      <div className={`mt-6 animate-pulse rounded-xl bg-[#f0ece4] ${tall ? 'h-56' : 'h-24'}`} />
    </div>
  )
}

export function Demo({
  brand = defaultArgs.brand,
  headline = defaultArgs.headline,
  reloadLabel = defaultArgs.reloadLabel,
  posts = defaultArgs.posts,
  loadingDurationMs = defaultArgs.loadingDurationMs,
}: DemoProps) {
  const [reloadToken, setReloadToken] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const id = window.setTimeout(() => setLoading(false), loadingDurationMs)
    return () => window.clearTimeout(id)
  }, [reloadToken, loadingDurationMs])

  return (
    <div className="bg-[#f6f3ec] px-6 py-16 text-[#1c1914]">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#6b655c]">{brand}</p>
            <h2 className="mt-1 font-display text-3xl">{headline}</h2>
          </div>
          <button
            type="button"
            onClick={() => setReloadToken((token) => token + 1)}
            className="border border-[#1c1914] px-4 py-2 text-sm"
          >
            {reloadLabel}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {loading
            ? posts.map((post, index) => (
                <SkeletonTile key={`skeleton-${index}`} tall={post.tall} />
              ))
            : posts.map((post) => (
                <article
                  key={post.title}
                  className={`rounded-2xl border border-[#e4e0d8] bg-white p-5 ${post.tall ? 'lg:row-span-2' : ''}`}
                >
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm text-[#6b655c]">
                    {post.author} · {post.time}
                  </p>
                  <div
                    className={`mt-6 rounded-xl bg-linear-to-r from-[#d9e8df] to-[#f0e2c8] ${post.tall ? 'h-56' : 'h-24'}`}
                  />
                </article>
              ))}
        </div>
      </div>
    </div>
  )
}
