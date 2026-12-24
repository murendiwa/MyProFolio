import type { AgentId } from '../agents/agents'

/**
 * The only language the animation understands. The scripted build speaks it today;
 * a real AI service can speak it later without the animation changing.
 */
export type BuildEvent =
  | { type: 'agent.started'; agent: AgentId; message: string }
  | { type: 'agent.task_started'; agent: AgentId; message: string }
  | { type: 'agent.progress'; agent: AgentId; progress: number }
  | { type: 'agent.task_completed'; agent: AgentId; message: string }
  | { type: 'agent.error'; agent: AgentId; message: string }
  | { type: 'build.completed' }
