import Link from 'next/link'
import { roadmaps } from '@/lib/roadmap'
import { people, type Person } from '@/lib/people'
import { RoadmapView } from './RoadmapView'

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
    return <PendingView person={person} />
  }

  return <RoadmapView person={person} stages={data.uk.stages} summary={data.uk.summary} />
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

function PendingView({ person }: { person: Person }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <BackLink />
      <header className="mt-6 mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="text-3xl font-semibold tracking-tight">{person.name}</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">{person.role}</p>
      </header>
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-zinc-600 dark:text-zinc-300">Роадмеп ще не заповнений.</p>
      </div>
    </main>
  )
}
