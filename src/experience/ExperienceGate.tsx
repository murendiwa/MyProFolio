import { useCallback, useState } from 'react'
import ExperienceBoundary from './ExperienceBoundary'
import { markWelcomeSeen, shouldShowWelcome } from './welcome/visit'
import WelcomeScreen from './welcome/WelcomeScreen'

/**
 * Sits beside the site, never around it: the page underneath is always complete,
 * so removing the intro at any moment leaves a working site.
 */
export default function ExperienceGate() {
  const [showWelcome, setShowWelcome] = useState(shouldShowWelcome)

  const finish = useCallback(() => {
    markWelcomeSeen()
    setShowWelcome(false)
  }, [])

  if (!showWelcome) return null

  return (
    <ExperienceBoundary>
      {/* Phase 3 starts the agents here when the visitor chose to initiate. */}
      <WelcomeScreen onDone={finish} />
    </ExperienceBoundary>
  )
}
