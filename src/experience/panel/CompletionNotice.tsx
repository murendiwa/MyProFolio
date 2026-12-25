import { domAnimation, LazyMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Ref } from 'react'
import AgentCursor from '../agents/AgentCursor'
import { agents } from '../agents/agents'

interface CompletionNoticeProps {
  onTop: () => void
  onClose: () => void
  topRef: Ref<HTMLButtonElement>
}

/** One last freeway sign. It blocks nothing: the site around it already works. */
export default function CompletionNotice({ onTop, onClose, topRef }: CompletionNoticeProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <m.section
        aria-label="Build completed"
        className="completion bg-sign text-paper"
        initial={{ y: 220 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 24, delay: 0.35 }}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg border-2 border-paper/90 px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1 basis-52" role="status">
            <p className="flex items-center gap-2 font-display text-3xl leading-tight font-extrabold uppercase max-[359px]:text-2xl">
              Build completed
              <span className="flex" aria-hidden="true">
                {agents.map((agent) => (
                  <AgentCursor key={agent.id} color={agent.color} className="-ml-1 w-5" />
                ))}
              </span>
            </p>
            <p className="leading-snug">All three agents are done. The road is open.</p>
          </div>
          <div className="flex gap-2">
            <button
              ref={topRef}
              type="button"
              onClick={onTop}
              className="cursor-pointer rounded-md border-2 border-ink bg-marker px-4 py-1.5 font-display text-lg font-bold tracking-wider whitespace-nowrap text-ink max-[359px]:px-3 uppercase hover:bg-paper"
            >
              Back to the top
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border-2 border-paper px-4 max-[359px]:px-3 py-1.5 font-display text-lg font-bold tracking-wider uppercase hover:bg-paper hover:text-sign"
            >
              Close
            </button>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  )
}
