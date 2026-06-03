'use client'

import { useState } from 'react'
import type { Person } from '@/lib/people'
import type { Stage, Summary } from '@/lib/roadmap'

type Section = 'roadmap' | 'goals' | 'feedback'
type View = 'stepper' | 'list'

const SECTIONS: { value: Section; label: string }[] = [
  { value: 'roadmap', label: 'Поточний роадмап' },
  { value: 'goals', label: 'Цілі' },
  { value: 'feedback', label: 'Фідбек' },
]

export function RoadmapView({
  person,
  stages,
  summary,
}: {
  person: Person
  stages: Stage[]
  summary: Summary
}) {
  const [section, setSection] = useState<Section>('roadmap')
  const [view, setView] = useState<View>('stepper')

  return (
    <>
      <PageHeader title={person.name} />

      <nav className="tabs" role="tablist">
        {SECTIONS.map((s) => (
          <button
            key={s.value}
            type="button"
            role="tab"
            onClick={() => setSection(s.value)}
            className={`tab${section === s.value ? ' is-active' : ''}`}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {section === 'roadmap' && (
        <>
          <div className="segmented" role="tablist">
            {(['stepper', 'list'] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                onClick={() => setView(v)}
                className={`segmented-button${view === v ? ' is-active' : ''}`}
              >
                {v === 'stepper' ? 'Степпер' : 'Списком'}
              </button>
            ))}
          </div>

          {view === 'stepper' ? (
            <StepperView stages={stages} summary={summary} />
          ) : (
            <ListView stages={stages} summary={summary} />
          )}
        </>
      )}

      {section === 'goals' && (
        <div className="summary-intro">
          <p>Цілі ще не задані.</p>
        </div>
      )}

      {section === 'feedback' && (
        <div className="summary-intro">
          <p>Фідбек ще не заповнений.</p>
        </div>
      )}
    </>
  )
}

export function PageHeader({ title }: { title: string }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        <div className="page-subtitle">
          Roadmap <span className="brand">bystrov</span>
          <span className="brand-tld">.agency</span>
        </div>
      </div>
    </header>
  )
}

function ListView({ stages, summary }: { stages: Stage[]; summary: Summary }) {
  return (
    <div>
      {stages.map((s, i) => (
        <StageView key={i} stage={s} />
      ))}
      <SummaryView summary={summary} />
    </div>
  )
}

function StepperView({ stages, summary }: { stages: Stage[]; summary: Summary }) {
  const [step, setStep] = useState(0)
  const lastStep = stages.length
  const dots = [...stages.map((s) => s.step), summary.step]

  return (
    <div>
      <div className="stepper-progress">
        {dots.map((label, i) => {
          const isActive = i === step
          const isDone = i < step
          const cls = ['step-dot', isActive && 'is-active', isDone && 'is-done']
            .filter(Boolean)
            .join(' ')
          return (
            <button key={i} type="button" onClick={() => setStep(i)} className={cls}>
              {label}
            </button>
          )
        })}
      </div>

      {step < stages.length ? (
        <StageView stage={stages[step]} />
      ) : (
        <SummaryView summary={summary} />
      )}

      <div className="stepper-nav">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          ← Назад
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(lastStep, s + 1))}
          disabled={step === lastStep}
        >
          Далі →
        </button>
      </div>
    </div>
  )
}

function StageView({ stage }: { stage: Stage }) {
  return (
    <section className="stage">
      <header className="stage-header">
        <h2 className="stage-title">{stage.title}</h2>
        <div className="stage-meta">{stage.dates}</div>
        <div className="stage-meta">{stage.sp}</div>
        <div className="stack">Стек: {stage.stack}</div>
      </header>

      {stage.blocks.map((b, i) => (
        <div key={i} className="block">
          <div className="block-title">
            <span className="block-icon">{b.icon}</span>
            {b.title}
          </div>
          <ul>
            {b.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      {stage.businessTasks.length > 0 && (
        <div className="business-tasks">
          <div className="business-tasks-title">
            <span>💼</span>Бізнес-задачі
          </div>
          <ul>
            {stage.businessTasks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="projects">🗂 Проєкти: {stage.projects}</div>
    </section>
  )
}

function SummaryView({ summary }: { summary: Summary }) {
  return (
    <section>
      <div className="summary-intro">
        <h2>{summary.intro.title}</h2>
        <p>{summary.intro.text}</p>
      </div>

      <div className="summary-grid">
        {summary.cards.map((c, i) => (
          <div key={i} className="summary-card">
            <div className="summary-card-title">
              <span className="summary-icon">{c.icon}</span>
              {c.title}
            </div>
            <ul>
              {c.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="summary-projects">
        <div className="summary-card-title">
          <span className="summary-icon">{summary.projects.icon}</span>
          {summary.projects.title}
        </div>
        <p>{summary.projects.text}</p>
      </div>
    </section>
  )
}
