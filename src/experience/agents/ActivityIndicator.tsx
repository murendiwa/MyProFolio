import type { AgentStatus } from './agents'

/** Shape as well as motion tells the states apart, so none of them relies on colour. */
export default function ActivityIndicator({ status }: { status: AgentStatus }) {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {status === 'STANDBY' && <circle cx="8" cy="8" r="5" />}
      {status === 'WORKING' && <circle cx="8" cy="8" r="5.5" strokeDasharray="6 5.5" className="agent-spin" />}
      {status === 'COMPLETED' && <path d="M2.5 8.5L6.5 12.5L13.5 4" />}
      {status === 'ERROR' && <path d="M8 2v7M8 12v2" />}
    </svg>
  )
}
