import { posts } from '../data/posts'
import { Container, SectionTitle } from './ui'

export default function Writing() {
  if (posts.length === 0) return null

  return (
    <section id="writing" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Notes from the road" title="Writing" />
        <div className="grid gap-4">
          {posts.map((post) => (
            <details key={post.id} data-build="post" className="sheet group overflow-hidden">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 hover:bg-marker/15 focus-visible:-outline-offset-3 sm:p-7 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[clamp(26px,4.4vw,38px)] leading-none font-bold tracking-wide uppercase">{post.title}</h3>
                  <p className="mt-2 max-w-[62ch] text-ink-soft">{post.summary}</p>
                  <p className="mt-3 font-mono text-xs text-ink-soft">From building {post.from}</p>
                </div>
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md border-2 border-ink bg-marker font-display text-2xl leading-none font-bold transition-transform group-open:rotate-90">
                  ➜
                </span>
              </summary>
              <div className="max-w-[66ch] space-y-4 px-5 pb-7 text-lg sm:px-7">
                {post.body.map((block) =>
                  typeof block === 'string' ? (
                    <p key={block}>{block}</p>
                  ) : (
                    <pre key={block.code} tabIndex={0} className="overflow-x-auto rounded-md bg-asphalt p-4 font-mono text-[13px] leading-relaxed text-paper">
                      <code>{block.code}</code>
                    </pre>
                  ),
                )}
                <p>
                  <a href={post.link} target="_blank" rel="noreferrer" className="font-semibold underline decoration-marker decoration-3 underline-offset-4 hover:bg-marker">
                    Read the code on GitHub
                  </a>
                </p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
