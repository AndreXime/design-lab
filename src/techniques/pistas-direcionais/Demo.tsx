import { type FormEvent, useState } from 'react'

export function Demo() {
  const [done, setDone] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDone(true)
  }

  return (
    <div className="bg-[#0f1722] px-6 py-20 text-[#e7edf5]">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm text-[#7f93b0]">Lista de espera · Signal</p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl">
            Entre antes do lançamento público
          </h1>
          <p className="mt-4 max-w-md text-[#9aadc6]">
            A linha e a seta puxam o olhar até o formulário. Sem badges flutuantes.
          </p>
          <svg
            className="mt-10 hidden h-28 w-40 text-[#5ee0b5] lg:block"
            viewBox="0 0 160 112"
            fill="none"
            aria-hidden
          >
            <title>Pista visual até o formulário</title>
            <path
              d="M8 8 C 40 20, 70 70, 120 78"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <path d="M108 68 L128 80 L108 92" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div className="mt-8 flex justify-center lg:hidden" aria-hidden>
            <svg className="h-12 w-8 text-[#5ee0b5]" viewBox="0 0 32 48" fill="none">
              <title>Seta para o formulário</title>
              <path d="M16 4 V36" stroke="currentColor" strokeWidth="2" strokeDasharray="3 4" />
              <path d="M8 28 L16 40 L24 28" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <form
          id="waitlist"
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/10 bg-[#162032] p-6 shadow-[0_0_0_1px_rgba(94,224,181,0.15)]"
        >
          <label className="block text-sm text-[#9aadc6]" htmlFor="email">
            Seu email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="voce@empresa.com"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#0f1722] px-3 py-3 text-[#e7edf5] outline-none focus:ring-2 focus:ring-[#5ee0b5]"
          />
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-[#5ee0b5] py-3 text-sm font-semibold text-[#0b1a14]"
          >
            {done ? 'Você está na lista' : 'Quero acesso early'}
          </button>
        </form>
      </div>
    </div>
  )
}
