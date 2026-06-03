'use client'

import { useState } from 'react'
import Link from 'next/link'
import { people, categoryLabels, type Category } from '@/lib/people'

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('')
}

export default function Home() {
  const [category, setCategory] = useState<Category>('developers')
  const list = people[category]

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-semibold tracking-tight">Bystrov Agency · Roadmap</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">Team development progress</p>
      </header>

      <div className="mb-10 inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900">
        {(Object.keys(people) as Category[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              category === c
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {categoryLabels[c]}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map((p) => (
          <li key={p.id}>
            <Link
              href={`/u/${p.id}`}
              className="group flex flex-col items-center text-center outline-none"
            >
              <div
                className={`flex h-24 w-24 items-center justify-center rounded-full text-2xl font-semibold text-white shadow-md ring-2 ring-white transition-transform group-hover:scale-105 group-focus-visible:ring-zinc-900 dark:ring-zinc-900 dark:group-focus-visible:ring-white ${p.color}`}
              >
                {initials(p.name)}
              </div>
              <div className="mt-3 text-sm font-medium text-zinc-900 group-hover:underline dark:text-zinc-100">
                {p.name}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{p.role}</div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
