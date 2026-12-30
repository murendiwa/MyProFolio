import { Plus } from 'lucide-react'
import { posts } from '../data/posts'
import { Band, Title } from './ui'

export default function Writing() {
  if (posts.length === 0) return null

  return (
    <Band id="writing">
      <Title>Notes on my own code</Title>
      <div className="mt-10 border-b-2 border-petal">
        {posts.map((post) => (
          <details key={post.id} className="group border-t-2 border-petal">
            <summary className="flex cursor-pointer list-none items-start gap-6 py-8 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0 flex-1">
                <h3 className="max-w-[24ch] text-[clamp(26px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.015em] group-hover:underline group-hover:decoration-bloom group-hover:decoration-4 group-hover:underline-offset-6">
                  {post.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-lg text-ink-soft">
                  {post.summary} From building {post.from}.
                </p>
              </div>
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-bloom transition-transform duration-200 group-open:rotate-45">
                <Plus className="size-6" />
              </span>
            </summary>
            <div className="max-w-[64ch] space-y-5 pb-12 text-lg">
              {post.body.map((block) =>
                typeof block === 'string' ? (
                  <p key={block}>{block}</p>
                ) : (
                  <pre key={block.code} tabIndex={0} className="overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-sm leading-relaxed text-white">
                    <code>{block.code}</code>
                  </pre>
                ),
              )}
              <p>
                <a href={post.link} target="_blank" rel="noreferrer" className="font-semibold underline decoration-bloom decoration-3 underline-offset-4 hover:decoration-ink">
                  Read the code on GitHub
                </a>
              </p>
            </div>
          </details>
        ))}
      </div>
    </Band>
  )
}
