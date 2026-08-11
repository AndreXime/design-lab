import { useEffect, useState } from 'react'

const posts = [
  { title: 'Como medir retenção sem vaidade', author: 'Ana Ruiz', time: '4 min' },
  { title: 'Checklist de handoff design → eng', author: 'Leo Prado', time: '6 min' },
  { title: 'Por que whitespace vende', author: 'Mia Costa', time: '3 min' },
]

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-[#e4e0d8] bg-white p-5">
      <div className="h-4 w-2/3 animate-pulse rounded bg-[#e8e4dc]" />
      <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-[#ebe7df]" />
      <div className="mt-6 h-24 animate-pulse rounded-xl bg-[#f0ece4]" />
    </div>
  )
}

export function Demo() {
  const [reloadToken, setReloadToken] = useState(0)
  const [loading, setLoading] = useState(true)

  // biome-ignore lint/correctness/useExhaustiveDependencies: reloadToken dispara um novo ciclo de loading
  useEffect(() => {
    setLoading(true)
    const id = window.setTimeout(() => setLoading(false), 1200)
    return () => window.clearTimeout(id)
  }, [reloadToken])

  return (
    <div className="bg-[#f6f3ec] px-6 py-16 text-[#1c1914]">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#6b655c]">Feed · Leaf</p>
            <h2 className="mt-1 font-display text-3xl">Conteúdo em carregamento</h2>
          </div>
          <button
            type="button"
            onClick={() => setReloadToken((token) => token + 1)}
            className="border border-[#1c1914] px-4 py-2 text-sm"
          >
            Simular reload
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4">
          {loading
            ? [0, 1, 2].map((key) => <SkeletonCard key={key} />)
            : posts.map((post) => (
                <article
                  key={post.title}
                  className="rounded-2xl border border-[#e4e0d8] bg-white p-5"
                >
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm text-[#6b655c]">
                    {post.author} · {post.time}
                  </p>
                  <div className="mt-6 h-24 rounded-xl bg-linear-to-r from-[#d9e8df] to-[#f0e2c8]" />
                </article>
              ))}
        </div>
      </div>
    </div>
  )
}
