import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import ExperienceBoundary from './ExperienceBoundary'
import { markWelcomeSeen, shouldShowWelcome } from './welcome/visit'
import WelcomeScreen from './welcome/WelcomeScreen'

// GSAP and the agents live in their own file, so visitors who skip never wait for them.
const loadStage = () => import('./agents/AgentStage')
const AgentStage = lazy(loadStage)

const LOAD_LIMIT_MS = 4000

/** Dark cover while the agents download. Gives up rather than holding the visitor. */
function StageLoading({ onGiveUp }: { onGiveUp: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onGiveUp, LOAD_LIMIT_MS)
    return () => clearTimeout(timer)
  }, [onGiveUp])
  return (
    <div role="status" className="fixed inset-0 z-70 grid place-items-center bg-asphalt font-mono text-sm text-marker">
      Calling the agents
    </div>
  )
}

/**
 * Sits beside the site, never around it: the page underneath is always complete,
 * so removing the intro at any moment leaves a working site.
 */
export default function ExperienceGate() {
  const [welcome, setWelcome] = useState(shouldShowWelcome)
  const [stage, setStage] = useState(false)

  // Fetch the agents while the visitor reads. A failure here is handled when they are needed.
  useEffect(() => {
    if (welcome) loadStage().catch(() => {})
  }, [welcome])

  const initiate = useCallback(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStage(true)
  }, [])

  const closeWelcome = useCallback(() => {
    markWelcomeSeen()
    setWelcome(false)
  }, [])

  const closeStage = useCallback(() => setStage(false), [])

  return (
    <>
      {stage && (
        <ExperienceBoundary>
          <Suspense fallback={<StageLoading onGiveUp={closeStage} />}>
            <AgentStage uncovered={!welcome} onDone={closeStage} />
          </Suspense>
        </ExperienceBoundary>
      )}
      {welcome && (
        <ExperienceBoundary>
          <WelcomeScreen onInitiate={initiate} onDone={closeWelcome} />
        </ExperienceBoundary>
      )}
    </>
  )
}
