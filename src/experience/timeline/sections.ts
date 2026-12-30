import type { AgentId } from '../agents/agents'
import { rowsOf, type Beat, type Lane } from './beats'
import type { Score } from './score'
import { prepare, type Prepared, type Task } from './tasks'

type Find = (name: string) => HTMLElement[]

/** Finds things to build inside one section. A missing piece is skipped, never an error. */
const within = (id: string): Find => {
  const root = document.getElementById(id)
  return (name) => Array.from(root?.querySelectorAll<HTMLElement>(`[data-build="${name}"]`) ?? [])
}

const pieces = (card: HTMLElement, name: string) => Array.from(card.querySelectorAll<HTMLElement>(`[data-build="${name}"]`))

/** Everything below the hero, top to bottom, as beats. */
export function planSections(score: Score): Beat[] {
  const job =
    (agent: AgentId, gesture: Task['gesture'], reveal: Task['reveal'], duration: number, message: string) =>
    (el: HTMLElement): Prepared =>
      prepare(score, { agent, gesture, reveal, duration, message, el })

  const write = (message: string, duration = 1) => job('storyteller', 'type', 'type', duration, message)
  const lanes = (...all: (Lane | null)[]) => all.filter((lane): lane is Lane => lane !== null && lane.steps.length > 0)

  const beats: Beat[] = []
  const add = (at: HTMLElement | undefined, all: Lane[], extras?: Beat['extras']) => {
    if (at && all.length) beats.push({ at, lanes: all, extras })
  }
  const heading = (find: Find, message: string) => {
    const [title] = find('section-title')
    add(title, lanes({ steps: [title].filter(Boolean).map(write(message, 1)) }))
  }

  // About: the story, the details board, and a sign beside the late nights
  const about = within('about')
  heading(about, 'Opening the story…')
  const [text] = about('about-text')
  const [details] = about('about-details')
  const story: Lane = { steps: about('about-text').map(write('Telling the story so far…', 2.6)) }
  const sticker: Lane = { steps: about('about-sign').map(job('artisan', 'fit', 'stick', 0.8, 'Putting up a sign…')), delay: 1.2 }
  const board: Lane = { steps: about('about-details').map(job('architect', 'drag', 'wipe', 1.4, 'Fitting the details board…')) }
  if (text && details && rowsOf([text, details]).length === 1) {
    add(text, lanes(story, board, sticker))
  } else {
    add(text, lanes(story, sticker))
    add(details, lanes(board))
  }

  const [points] = about('about-points')
  add(points, lanes({ steps: about('about-points').map(job('architect', 'drag', 'wipe', 1, 'Setting out the strengths…')) }))

  // The roadmap: the Artisan lays the road while the Storyteller tells each stop
  const roads = about('step-road')
  const stops = about('step-text')
  const signs = about('road-sign')
  const landmarks = about('step-landmark')
  roads.forEach((road, i) => {
    const last = i === roads.length - 1
    const paint = job('artisan', 'drag', 'pour', 1.2, i % 2 ? 'Painting lane markings…' : 'Laying the road…')
    const intro = i === 0 ? about('road-heading').map(write('Naming the journey…', 0.7)) : []
    add(
      road,
      lanes(
        { steps: [paint(road), ...(last ? signs : landmarks.slice(i, i + 1)).map(job('artisan', 'fit', 'stick', 0.7, last ? 'Putting up a sign…' : 'Sketching the landmark…'))] },
        { steps: [...intro, ...stops.slice(i, i + 1).map(write('Writing this stop…', 0.9))], delay: 0.2 },
      ),
    )
  })

  // Projects: frames, then words, then colour
  const work = within('projects')
  heading(work, 'Introducing the projects…')
  for (const row of rowsOf(work('card'))) {
    const inRow = (name: string) => row.flatMap((card) => pieces(card, name))
    // the colour arrives with the tags, after the frame and the words
    const colours = row.map((card) => score.addReveal(card, 'colour'))
    add(
      row[0],
      lanes(
        { steps: row.map(job('architect', 'drag', 'wipe', 0.9, 'Setting the card grid…')) },
        { steps: inRow('card-text').map(write('Refining descriptions…', 0.9)), delay: 0.9 },
        { steps: inRow('card-tags').map(job('artisan', 'fit', 'rise', 0.7, 'Adding colour…')), delay: 1.5 },
      ),
      colours,
    )
  }
  const [more] = work('more-projects')
  add(more, lanes({ steps: work('more-projects').map(job('artisan', 'fit', 'fade', 0.6, 'Signposting GitHub…')) }))

  // Skills: panels go up, then the bars fill
  const skills = within('skills')
  heading(skills, 'Listing the skills…')
  for (const row of rowsOf(skills('skill-panel'))) {
    const bars = row.flatMap((panel) => pieces(panel, 'skill-bar'))
    add(
      row[0],
      lanes(
        { steps: row.map(job('architect', 'drag', 'wipe', 0.8, 'Mounting the panels…')) },
        { steps: bars.map(job('artisan', 'fit', 'bars', 0.35, 'Filling the skill bars…')), delay: 0.9 },
      ),
    )
  }

  // Writing: one sheet per piece
  const writing = within('writing')
  heading(writing, 'Opening the notebook…')
  for (const sheet of writing('post')) {
    add(sheet, lanes({ steps: [sheet].map(write('Setting down the lesson…', 0.8)) }))
  }

  // Certifications: one frame per certificate, or a single empty one
  const certs = within('certifications')
  heading(certs, 'Checking the papers…')
  for (const row of rowsOf(certs('cert-card'))) {
    add(row[0], lanes({ steps: row.map(job('artisan', 'fit', 'develop', 0.9, 'Hanging the frames…')) }))
  }

  // Resume
  const resume = within('resume')
  heading(resume, 'Fetching the resume…')
  const [desk] = resume('resume-panel')
  add(
    desk,
    lanes(
      { steps: resume('resume-panel').map(job('architect', 'drag', 'wipe', 1.2, 'Setting up the desk…')) },
      { steps: resume('resume-text').map(write('Summing it all up…', 0.8)), delay: 0.7 },
      { steps: resume('resume-actions').map(job('artisan', 'fit', 'rise', 0.8, 'Polishing the buttons…')), delay: 1 },
    ),
  )

  // Contact: all three on the last sign
  const contact = within('contact')
  heading(contact, 'Writing the last exit…')
  const [panel] = contact('contact-panel')
  add(
    panel,
    lanes(
      { steps: contact('contact-panel').map(job('architect', 'drag', 'wipe', 1.2, 'Raising the last sign…')) },
      { steps: contact('contact-lead').map(write('Signing off…', 0.7)), delay: 0.7 },
      { steps: contact('contact-list').map(job('artisan', 'fit', 'rise', 1.1, 'Connecting the links…')), delay: 0.9 },
    ),
    Array.from(document.querySelectorAll<HTMLElement>('footer')).map((el) => score.addReveal(el, 'fade')),
  )
  return beats
}
