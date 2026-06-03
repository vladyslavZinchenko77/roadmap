'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Person } from '@/lib/people'
import type { Stage, Summary } from '@/lib/roadmap'

type View = 'stepper' | 'list'

export function RoadmapView({
  person,
  stages,
  summary,
}: {
  person: Person
  stages: Stage[]
  summary: Summary
}) {
  const [view, setView] = useState<View>('stepper')

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      >
        ← На головну
      </Link>

      <header className="mt-6 mb-8 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <h1 className="text-3xl font-semibold tracking-tight">{person.name}</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          {person.role} · Bystrov Agency
        </p>
      </header>

      <div className="mb-10 inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900">
        {(['stepper', 'list'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              view === v
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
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
    </main>
  )
}

function ListView({ stages, summary }: { stages: Stage[]; summary: Summary }) {
  return (
    <div className="space-y-12">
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
      <div className="mb-8 flex flex-wrap items-center gap-2 sm:gap-3">
        {dots.map((label, i) => {
          const isActive = i === step
          const isDone = i < step
          return (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : isDone
                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div>
        {step < stages.length ? (
          <StageView stage={stages[step]} />
        ) : (
          <SummaryView summary={summary} />
        )}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="cursor-pointer rounded-full border border-zinc-200 bg-white px-5 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
        >
          ← Назад
        </button>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {step + 1} / {lastStep + 1}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(lastStep, s + 1))}
          disabled={step === lastStep}
          className="cursor-pointer rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Далі →
        </button>
      </div>
    </div>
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
