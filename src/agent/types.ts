export type AgentToolType = 'search' | 'code' | 'browser' | 'memory'

export interface AgentTool {
  id: string
  name: string
  type: AgentToolType
  description: string
}

export type PlannerStepStatus = 'pending' | 'running' | 'done' | 'error'

export interface PlannerStep {
  id: string
  title: string
  detail: string
  status: PlannerStepStatus
}

export interface AgentStateSnapshot {
  id: string
  timestamp: string
  summary: string
  plannerSteps: PlannerStep[]
  activeToolId?: string
  memoryNotes: string[]
}

export interface AgentRunInput {
  id: string
  query: string
  createdAt: string
}

export interface AgentRunLogEntry {
  id: string
  timestamp: string
  from: 'user' | 'agent' | 'tool'
  content: string
  meta?: {
    toolId?: string
    plannerStepId?: string
  }
}

export interface AgentRun {
  id: string
  input: AgentRunInput
  logs: AgentRunLogEntry[]
  states: AgentStateSnapshot[]
}

