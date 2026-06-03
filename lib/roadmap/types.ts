export type Block = {
  icon: string
  title: string
  items: string[]
}

export type Stage = {
  step: string
  title: string
  dates: string
  sp: string
  stack: string
  blocks: Block[]
  businessTasks: string[]
  projects: string
}

export type SummaryCard = {
  icon: string
  title: string
  items: string[]
}

export type Summary = {
  step: string
  intro: { title: string; text: string }
  cards: SummaryCard[]
  projects: { icon: string; title: string; text: string }
}

export type Roadmap = {
  stages: Stage[]
  summary: Summary
}

export type PersonRoadmap = {
  uk: Roadmap
  en: Roadmap
}
