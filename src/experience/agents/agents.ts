export type AgentId = 'architect' | 'storyteller' | 'artisan'

export type AgentStatus = 'STANDBY' | 'WORKING' | 'COMPLETED' | 'ERROR'

export interface Agent {
  id: AgentId
  name: string
  role: string
  /** CSS colour, taken from the theme tokens in index.css */
  color: string
}

export const agents: readonly Agent[] = [
  { id: 'architect', name: 'The Architect', role: 'Structure and layout', color: 'var(--color-service)' },
  { id: 'storyteller', name: 'The Storyteller', role: 'Words and story', color: 'var(--color-storyteller)' },
  { id: 'artisan', name: 'The Artisan', role: 'Visuals and finish', color: 'var(--color-sign)' },
]

/** Structure, then words, then finish: the order they always work in. */
export const agentOrder: readonly AgentId[] = agents.map((agent) => agent.id)
