import type { Ref } from 'react'
import type { AgentState } from '../events/agentState'
import ActivityIndicator from './ActivityIndicator'
import AgentCursor from './AgentCursor'
import type { Agent } from './agents'

interface AgentMarkerProps {
  agent: Agent
  state: AgentState
  introducing: boolean
  ref: Ref<HTMLDivElement>
}

/** Cursor plus name label. Its position is written straight to the element by AgentStage. */
export default function AgentMarker({ agent, state, introducing, ref }: AgentMarkerProps) {
  return (
    <div ref={ref} className="agent-marker" data-agent={agent.id} data-status={state.status}>
      <div className="agent-body" data-introducing={introducing || undefined}>
        <AgentCursor color={agent.color} className="agent-pointer" />
        <div className="agent-label" style={{ backgroundColor: agent.color }}>
          <p className="font-display text-lg leading-tight font-bold">{agent.name}</p>
          <p className="agent-role text-[13px] leading-snug text-paper/85">{agent.role}</p>
          <p className="flex items-center gap-1.5 text-[13px] leading-snug">
            <ActivityIndicator status={state.status} />
            {state.message}
          </p>
        </div>
      </div>
    </div>
  )
}
