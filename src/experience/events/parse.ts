import { agentOrder, type AgentId } from '../agents/agents'
import type { BuildEvent } from './types'

/** Has to fit the label beside a cursor on a small phone. */
const MAX_MESSAGE = 34
const TASK = /^[a-z]+(-[a-z]+)*$/

const isAgent = (value: unknown): value is AgentId => agentOrder.some((id) => id === value)
const isMessage = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_MESSAGE
const isTask = (value: unknown): value is string => typeof value === 'string' && value.length <= 40 && TASK.test(value)

/**
 * Checks one event from the network. Returns a fresh object holding only the fields we
 * know, or null. The rules match server/app/events.py.
 */
export function parseEvent(data: string): BuildEvent | null {
  let raw: unknown
  try {
    raw = JSON.parse(data)
  } catch {
    return null
  }
  if (typeof raw !== 'object' || raw === null) return null
  const { type, mode, agent, task, message, progress } = raw as Record<string, unknown>

  if (type === 'build.started') return mode === 'scripted' ? { type, mode } : null
  if (type === 'build.completed') return { type }

  if (!isAgent(agent)) return null
  if (type === 'agent.started') return isMessage(message) ? { type, agent, message } : null

  if (!isTask(task)) return null
  switch (type) {
    case 'agent.progress':
      return typeof progress === 'number' && progress >= 0 && progress <= 1 ? { type, agent, task, progress } : null
    case 'agent.task_started':
    case 'agent.task_completed':
    case 'agent.error':
      return isMessage(message) ? { type, agent, task, message } : null
    default:
      return null
  }
}
