import type { Ref } from 'react'
import type { AgentState } from '../events/agentState'
import AgentCursor from './AgentCursor'
import type { Agent, AgentStatus } from './agents'

/** Shape as well as motion tells the states apart, so none of them relies on colour. */
function ActivityIndicator({ status }: { status: AgentStatus }) {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      {status === 'STANDBY' && <circle cx="8" cy="8" r="5" />}
      {status === 'WORKING' && <circle cx="8" cy="8" r="5.5" strokeDasharray="6 5.5" className="agent-spin" />}
      {status === 'COMPLETED' && <path d="M2.5 8.5L6.5 12.5L13.5 4" />}
      {status === 'ERROR' && <path d="M8 2v7M8 12v2" />}
    </svg>
  )
}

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
