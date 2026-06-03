import Link from 'next/link'
import { roadmaps } from '@/lib/roadmap'
import { people } from '@/lib/people'
import type { Stage, Summary } from '@/lib/roadmap'

function findPerson(id: string) {
  return [...people.managers, ...people.developers].find((p) => p.id === id)
}

export default async function UserRoadmapPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const person = findPerson(id)
  const data = roadmaps[id]

  if (!person) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <BackLink />
        <h1 className="mt-6 text-2xl font-semibold">Сторінку не знайдено</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Користувача з ID «{id}» не існує.
        </p>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <BackLink />
        <header className="mt-6 mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <h1 className="text-3xl font-semibold tracking-tight">{person.name}</h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">{person.role}</p>
        </header>
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-300">
            Роадмеп ще не заповнений.
          </p>
        </div>
      </main>
    )
  }

  const r = data.uk

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <BackLink />

      <header className="mt-6 mb-12 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="text-3xl font-semibold tracking-tight">{person.name}</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          {person.role} · Bystrov Agency
        </p>
      </header>

      <div className="space-y-12">
        {r.stages.map((s, i) => (
          <StageView key={i} stage={s} />
        ))}
        <SummaryView summary={r.summary} />
      </div>
    </main>
  )
}

function BackLink() {
  return (
    <Link
      href="/"
      className="inline-flex items-center text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
    >
      ← На головну
    </Link>
  )
}

function StageView({ stage }: { stage: Stage }) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
      <header className="mb-6 border-b border-zinc-100 pb-5 dark:border-zinc-800">
        <h2 className="text-xl font-semibold tracking-tight">{stage.title}</h2>
        <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{stage.dates}</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">{stage.sp}</div>
        <div className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Стек: {stage.stack}
        </div>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {stage.blocks.map((b, i) => (
          <div key={i} className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <span className="text-base">{b.icon}</span>
              <span>{b.title}</span>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {b.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {stage.businessTasks.length > 0 && (
        <div className="mt-6 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950/30">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
            <span>💼</span>
            <span>Бізнес-задачі</span>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-sm text-amber-900/90 dark:text-amber-100/90">
            {stage.businessTasks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
        🗂 Проєкти: {stage.projects}
      </div>
    </section>
  )
}

function SummaryView({ summary }: { summary: Summary }) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-sky-50 to-indigo-50 p-6 shadow-sm dark:border-zinc-800 dark:from-sky-950/40 dark:to-indigo-950/40 sm:p-8">
      <header className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight">{summary.intro.title}</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          {summary.intro.text}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {summary.cards.map((c, i) => (
          <div
            key={i}
            className="rounded-lg bg-white/70 p-4 backdrop-blur dark:bg-zinc-900/70"
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <span className="text-base">{c.icon}</span>
              <span>{c.title}</span>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {c.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-white/70 p-4 backdrop-blur dark:bg-zinc-900/70">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
          <span>{summary.projects.icon}</span>
          <span>{summary.projects.title}</span>
        </div>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">{summary.projects.text}</p>
      </div>
    </section>
  )
}
