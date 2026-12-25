import type { AgentId } from '../agents/agents'

/**
 * The only language the animation understands. The page's own script speaks it, and so
 * does the build service in server/, whose copy of these shapes is app/events.py.
 */
export type BuildEvent =
  /** where the run comes from, so the panel never has to guess */
  | { type: 'build.started'; mode: 'scripted' }
  | { type: 'agent.started'; agent: AgentId; message: string }
  /** `task` names a piece of the page, as in data-build="hero-title" */
  | { type: 'agent.task_started'; agent: AgentId; message: string; task?: string }
  | { type: 'agent.progress'; agent: AgentId; progress: number; task?: string }
  | { type: 'agent.task_completed'; agent: AgentId; message: string; task?: string }
  | { type: 'agent.error'; agent: AgentId; message: string; task?: string }
  | { type: 'build.completed' }
