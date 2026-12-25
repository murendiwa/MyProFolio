import { AnimatePresence, domAnimation, LazyMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useState, type Ref } from 'react'
import ActivityIndicator from '../agents/ActivityIndicator'
import AgentCursor from '../agents/AgentCursor'
import { agents, type AgentStatus } from '../agents/agents'
import type { AgentStates } from '../events/agentState'
import type { BuildProgress } from '../timeline/score'

const statusColour: Record<AgentStatus, string> = {
  STANDBY: 'text-paper/70',
  WORKING: 'text-marker',
  COMPLETED: 'text-paper',
  ERROR: 'bg-[#d42a1f] px-1.5 text-paper',
}

function Bar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span className={`block h-1 overflow-hidden bg-paper/20 ${className}`} aria-hidden="true">
      <span className="block h-full origin-left bg-marker" style={{ transform: `scaleX(${value / 100})` }} />
    </span>
  )
}

interface AgentPanelProps {
  states: AgentStates
  progress: BuildProgress
  /** phones start with the one-line version */
  startOpen: boolean
  /** the messages come from the build service */
  connected: boolean
  onSkip: () => void
  skipRef: Ref<HTMLButtonElement>
  ref: Ref<HTMLElement>
}

/** The build console along the bottom of the screen. It only reports; it controls nothing but Skip. */
export default function AgentPanel({ states, progress, startOpen, connected, onSkip, skipRef, ref }: AgentPanelProps) {
  const [open, setOpen] = useState(startOpen)
  const active = agents.find((a) => states[a.id].status === 'ERROR') ?? agents.find((a) => states[a.id].status === 'WORKING')

  const source = connected ? 'Simulated build, streamed by the service' : 'Simulated build'

  return (
    <LazyMotion features={domAnimation} strict>
      <m.section
        ref={ref}
        aria-label="Agent activity"
        className="agent-panel bg-asphalt text-paper"
        initial={{ y: 140 }}
        animate={{ y: 0 }}
        exit={{ y: 180 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.3, 1] }}
      >
        <div className="flex items-center gap-3 py-2 pr-2 pl-3 sm:gap-5 sm:pl-4">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="agent-activity-detail"
            onClick={() => setOpen((o) => !o)}
            className="flex shrink-0 cursor-pointer items-center gap-2 py-1.5 font-display text-lg leading-none font-bold hover:text-marker"
          >
            <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 4l4 4l4-4" />
            </svg>
            <span className="max-[359px]:sr-only">Agent activity</span>
          </button>

          <p className="hidden min-w-0 flex-1 truncate font-mono text-xs text-paper/70 sm:block">
            {source}
            {!open && active && <span className="text-paper">: {active.name}, {states[active.id].message}</span>}
          </p>

          <div
            role="progressbar"
            aria-label="Overall build progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.overall}
            className="flex min-w-0 flex-1 items-center gap-2.5 sm:max-w-56"
          >
            <Bar value={progress.overall} className="flex-1" />
            <span className="w-10 shrink-0 text-right font-mono text-sm text-marker">{progress.overall}%</span>
          </div>

          <button
            ref={skipRef}
            type="button"
            onClick={onSkip}
            className="shrink-0 cursor-pointer rounded-md border-2 border-paper px-3 py-1 font-display text-lg leading-tight font-bold tracking-wider uppercase hover:bg-paper hover:text-ink"
          >
            Skip<span className="max-sm:sr-only"> build</span>
          </button>
        </div>

        <div id="agent-activity-detail">
          <AnimatePresence initial={false}>
            {open && (
              <m.div
                key="detail"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="px-3 pb-1 font-mono text-xs text-paper/70 sm:hidden">{source}</p>
                <ul className="grid border-t border-paper/20 max-md:divide-y max-md:divide-paper/20 md:grid-cols-3 md:divide-x md:divide-paper/20">
                  {agents.map((agent) => {
                    const { status, message } = states[agent.id]
                    return (
                      <li key={agent.id} data-panel-agent={agent.id} className="min-w-0 px-3 py-2 sm:px-4">
                        <div className="flex items-center gap-2">
                          <AgentCursor color={agent.color} className="w-4 shrink-0" />
                          <span className="min-w-0 flex-1 truncate font-display text-base leading-tight font-bold">{agent.name}</span>
                          <span className={`flex shrink-0 items-center gap-1.5 font-mono text-xs ${statusColour[status]}`}>
                            <ActivityIndicator status={status} />
                            {status}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 font-mono text-xs">
                          <span className="min-w-0 flex-1 truncate text-paper/80">{message}</span>
                          <span className="shrink-0">{progress[agent.id]}%</span>
                        </div>
                        <Bar value={progress[agent.id]} className="mt-1.5" />
                      </li>
                    )
                  })}
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </m.section>
    </LazyMotion>
  )
}
