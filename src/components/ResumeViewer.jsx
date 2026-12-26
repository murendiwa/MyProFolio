import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

GlobalWorkerOptions.workerSrc = workerUrl

const button =
  'cursor-pointer rounded-md border-2 border-paper px-3 py-1 font-display text-lg font-bold tracking-wider uppercase hover:bg-paper hover:text-ink sm:px-4'

/** Draws every page to fit the width, twice as sharp as needed so it can be pinched larger. */
async function drawPages(pdf, holder, cancelled) {
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n)
    if (cancelled()) return
    const natural = page.getViewport({ scale: 1 })
    const viewport = page.getViewport({ scale: (Math.max(holder.clientWidth, 600) * 2) / natural.width })
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(viewport.width)
    canvas.height = Math.round(viewport.height)
    canvas.className = 'mb-4 block w-full bg-paper shadow-lg'
    await page.render({ canvas, viewport }).promise
    if (cancelled()) return
    holder.append(canvas)
  }
}

// Shows the resume on the page. Phones often cannot show a PDF inside a website,
// so the pages are drawn here instead of being left to the browser.
export default function ResumeViewer({ href, fileName, onClose }) {
  const dialogRef = useRef(null)
  const pagesRef = useRef(null)
  const [state, setState] = useState('loading')

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.documentElement.classList.add('viewer-open')
    return () => {
      document.documentElement.classList.remove('viewer-open')
      dialog.close()
    }
  }, [])

  useEffect(() => {
    let stopped = false
    const holder = pagesRef.current
    const loading = getDocument({ url: href })
    loading.promise
      .then((pdf) => drawPages(pdf, holder, () => stopped))
      .then(() => !stopped && setState('ready'))
      .catch((error) => {
        if (stopped) return
        console.error('Could not show the resume:', error)
        setState('failed')
      })
    return () => {
      stopped = true
      loading.destroy()
      holder.replaceChildren()
    }
  }, [href])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Resume"
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none flex-col bg-asphalt text-paper backdrop:bg-ink/75 open:flex sm:h-[94dvh] sm:w-[min(920px,94vw)] sm:rounded-xl sm:border-4 sm:border-ink"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="flex items-center gap-2 border-b-4 border-marker px-4 pt-[max(12px,env(safe-area-inset-top,0px))] pb-3 sm:gap-3">
        <h2 className="mr-auto font-display text-2xl leading-none font-extrabold tracking-wide uppercase">Resume</h2>
        <a href={href} download={fileName} className={button}>
          Download
        </a>
        <button type="button" onClick={onClose} className={button}>
          Close
        </button>
      </div>
      {/* focusable, so the arrow keys can scroll it */}
      <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-concrete p-3 text-ink sm:p-6" tabIndex={0} role="region" aria-label="Resume pages">
        {state !== 'ready' && (
          <p role="status" className="py-10 text-center">
            {state === 'loading' ? (
              'Opening the resume…'
            ) : (
              <>
                The resume could not be shown here.{' '}
                <a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  Open the PDF instead
                </a>
              </>
            )}
          </p>
        )}
        <div ref={pagesRef} role="img" aria-label="Pages of the resume. Download the PDF for a version with selectable text." />
      </div>
    </dialog>
  )
}
