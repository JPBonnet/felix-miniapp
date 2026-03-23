export type JobStatus = 'ok' | 'error' | 'never'

export interface CronJob {
  id: string
  name: string
  description: string
  scheduleExpr: string
  scheduleHuman: string
  enabled: boolean
  lastRunAtMs?: number
  nextRunAtMs?: number
  lastRunStatus: JobStatus
  category: string
  lastError?: string
}

export type TodoPriority = 'hoog' | 'medium' | 'laag'
export type TodoCategory = 'ChatPress' | 'Wtp' | 'KLS' | 'Werkspot' | 'Persoonlijk'

export interface Todo {
  id: string
  title: string
  category: TodoCategory
  priority: TodoPriority
  completed: boolean
  createdAt: number
}

export type TabId = 'cronjobs' | 'todos'
