import { createContext, lazy, Suspense, useCallback, useContext, useState } from 'react'
import { resume } from '../data/site'
import SlideToConfirm from './kokonutui/slide-to-confirm'

// The PDF reader is large, so it is only fetched when somebody opens the CV.
const loadViewer = () => import('./ResumeViewer')
const ResumeViewer = lazy(loadViewer)

const CvContext = createContext(null)

export const cvHref = import.meta.env.BASE_URL + resume.file

/** Holds the one CV reader that every "view my CV" control opens. */
export function CvProvider({ children }) {
  const [open, setOpen] = useState(false)

  // Resolves once the reader is on the page. Rejects if it cannot be fetched.
  const openCv = useCallback(async () => {
    await loadViewer()
    setOpen(true)
  }, [])

  return (
    <CvContext value={openCv}>
      {children}
      {open && (
        <Suspense fallback={null}>
          <ResumeViewer href={cvHref} fileName={resume.file} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </CvContext>
  )
}

// long enough for the ink to flood the track before the reader covers it
const settle = () => new Promise((resolve) => setTimeout(resolve, 700))

/** Slide the thumb across, or press Enter on it, to read the CV on the page. */
export function SlideToCv({ className }) {
  const openCv = useContext(CvContext)
  const [failed, setFailed] = useState(false)

  const confirm = async () => {
    setFailed(false)
    try {
      await settle()
      await openCv()
    } catch (error) {
      setFailed(true)
      throw error
    }
  }

  return (
    <div className={className}>
      <SlideToConfirm onConfirm={confirm} />
      {failed && (
        <p role="alert" className="mt-2 font-semibold">
          The reader did not load.{' '}
          <a href={cvHref} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            Open the PDF instead
          </a>
        </p>
      )}
    </div>
  )
}
