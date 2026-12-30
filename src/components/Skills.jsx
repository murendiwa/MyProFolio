import { skillGroups } from '../data/skills'
import { Band, Title } from './ui'

export default function Skills() {
  return (
    <Band id="skills" tone="petal">
      <Title>What I work with</Title>
      <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-2xl font-bold">{group.title}</h3>
            <ul className="mt-3">
              {group.skills.map((s) => (
                <li key={s.name} className="border-t-2 border-bloom/40 py-4">
                  <p className="flex items-baseline justify-between gap-4 font-display text-xl leading-tight font-semibold">
                    {s.name}
                    <span className="shrink-0 font-sans text-[15px] font-medium text-ink-soft">{s.level}</span>
                  </p>
                  <p className="mt-1 text-[16px] leading-snug text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Band>
  )
}
