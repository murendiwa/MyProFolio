interface AgentCursorProps {
  color: string
  className?: string
}

/** The agents' pointer. The white outline keeps it visible on the blue and green signs. */
export default function AgentCursor({ color, className = '' }: AgentCursorProps) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true">
      <path
        d="M3 3L21 14.5L12.6 16.2L8.4 24.5Z"
        style={{ fill: color }}
        stroke="var(--color-paper)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
