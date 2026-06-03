import Link from 'next/link'
import { roadmaps } from '@/lib/roadmap'
import { people } from '@/lib/people'
import { PageHeader, RoadmapView } from './RoadmapView'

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
      <>
        <BackLink />
        <PageHeader title="Сторінку не знайдено" />
        <p>Користувача з ID «{id}» не існує.</p>
      </>
    )
  }

  if (!data) {
    return (
      <>
        <BackLink />
        <PageHeader title={person.name} />
        <div className="summary-intro">
          <p>Роадмеп ще не заповнений.</p>
        </div>
      </>
    )
  }

  return (
    <>
      <BackLink />
      <RoadmapView person={person} stages={data.uk.stages} summary={data.uk.summary} />
    </>
  )
}

function BackLink() {
  return (
    <Link href="/" className="back-link">
      ← На головну
    </Link>
  )
}
