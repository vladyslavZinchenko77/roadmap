import type { PersonRoadmap } from './types'
import { vladyslavRoadmap } from './vladyslav'

export const roadmaps: Record<string, PersonRoadmap> = {
  vladyslav: vladyslavRoadmap,
}

export type { Roadmap, Stage, Summary, Block, SummaryCard, PersonRoadmap } from './types'
