import type { AgentId, AgentStatus } from '../agents/agents'
import type { BuildEvent } from './types'

export interface AgentState {
  status: AgentStatus
  message: string
  /** 0 to 1, for the current task */
  progress: number
}

export type AgentStates = Record<AgentId, AgentState>

const standby: AgentState = { status: 'STANDBY', message: 'Standing by', progress: 0 }

export const initialStates: AgentStates = {
  architect: standby,
  storyteller: standby,
  artisan: standby,
}

export function applyEvent(states: AgentStates, event: BuildEvent): AgentStates {
  if (event.type === 'build.started' || event.type === 'build.completed') return states
  const set = (next: Partial<AgentState>): AgentStates => ({
    ...states,
    [event.agent]: { ...states[event.agent], ...next },
  })
  switch (event.type) {
    case 'agent.started':
      return set({ status: 'STANDBY', message: event.message, progress: 0 })
    case 'agent.task_started':
      return set({ status: 'WORKING', message: event.message, progress: 0 })
    case 'agent.progress':
      return set({ progress: Math.min(1, Math.max(0, event.progress)) })
    case 'agent.task_completed':
      return set({ status: 'COMPLETED', message: event.message, progress: 1 })
    case 'agent.error':
      return set({ status: 'ERROR', message: event.message })
  }
}
