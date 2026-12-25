import type { AgentId } from '../agents/agents'
import type { BuildEvent } from './types'

/**
 * What the build service has said about each task so far.
 *
 * The service works at its own speed and the visitor scrolls at theirs, in both
 * directions. So its events are not played as they arrive: they are kept here, and the
 * show looks up the note for a task when the visitor reaches it.
 */
export type Notes = ReadonlyMap<string, { agent: AgentId; message: string; failed: boolean }>

export const noNotes: Notes = new Map()

export function addNote(notes: Notes, event: BuildEvent): Notes {
  if ((event.type !== 'agent.task_started' && event.type !== 'agent.error') || !event.task) return notes
  const { agent, message, task } = event
  return new Map(notes).set(task, { agent, message, failed: event.type === 'agent.error' })
}

/** The page's own event, reworded by the service if it had something to say about this task. */
export function withNote(event: BuildEvent, notes: Notes): BuildEvent {
  if (event.type !== 'agent.task_started' || !event.task) return event
  const note = notes.get(event.task)
  if (note?.agent !== event.agent) return event
  return { ...event, type: note.failed ? 'agent.error' : 'agent.task_started', message: note.message }
}
