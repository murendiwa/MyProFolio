import { motion, useReducedMotion } from 'motion/react'
import { type ComponentProps, type ReactNode, useState } from 'react'
import { cn } from '@/lib/utils'
import { type GlassIcon, linkProps, Pane, useRimLight } from './liquid-glass-button'

// Plain links, buttons and a nav bar cut from the same glass as LiquidGlassButton.

const shape =
  'relative inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[24px] px-5 whitespace-nowrap select-none font-display text-lg font-semibold tracking-wider text-neutral-950 uppercase dark:text-white'

/** The label sits above the pane and darkens a little under the pointer. */
const face =
  'absolute inset-0 rounded-[inherit] transition-colors duration-150 group-hover:bg-black/[0.06] group-active:bg-black/[0.12] dark:group-hover:bg-white/[0.1] dark:group-active:bg-white/[0.16]'

interface Shared {
  icon?: GlassIcon
  /** Off over a flat colour, where there is nothing to bend. */
  refract?: boolean
  children: ReactNode
}

function Face({ icon: Icon, refract, children, angle }: Shared & { angle: ReturnType<typeof useRimLight>['angle'] }) {
  return (
    <>
      <Pane angle={angle} refract={refract} />
      <span aria-hidden="true" className={face} />
      {Icon && <Icon aria-hidden="true" className="relative size-[18px] shrink-0" />}
      <span className="relative">{children}</span>
    </>
  )
}

export function GlassLink({ icon, refract = false, className, children, href, ...props }: Shared & { href: string } & Omit<ComponentProps<'a'>, 'href' | 'children'>) {
  const { angle, onPointerMove } = useRimLight()
  return (
    <a {...linkProps(href)} {...props} className={cn(shape, 'group', className)} onPointerMove={onPointerMove}>
      <Face icon={icon} refract={refract} angle={angle}>
        {children}
      </Face>
    </a>
  )
}

export function GlassButton({ icon, refract = false, className, children, ...props }: Shared & Omit<ComponentProps<'button'>, 'children'>) {
  const { angle, onPointerMove } = useRimLight()
  return (
    <button type="button" {...props} className={cn(shape, 'group', className)} onPointerMove={onPointerMove}>
      <Face icon={icon} refract={refract} angle={angle}>
        {children}
      </Face>
    </button>
  )
}

/** One pane holding every section link. A highlight glides to the one under the pointer. */
export function GlassNav({ links, active, className }: { links: { id: string; label: string }[]; active: string; className?: string }) {
  const { angle, onPointerMove } = useRimLight()
  const [hovered, setHovered] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const lit = hovered ?? active

  return (
    <div className={cn('relative h-12 rounded-[24px] p-1', className)} onPointerMove={onPointerMove} onPointerLeave={() => setHovered(null)}>
      <Pane angle={angle} />
      <ul className="relative flex h-full">
        {links.map((l) => (
          <li key={l.id} className="relative">
            {lit === l.id && (
              <motion.span
                aria-hidden="true"
                layoutId="nav-highlight"
                className="absolute inset-0 bg-white/15"
                style={{ borderRadius: 20 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', visualDuration: 0.25, bounce: 0.15 }}
              />
            )}
            <a
              href={`#${l.id}`}
              aria-current={active === l.id ? 'true' : undefined}
              onPointerEnter={() => setHovered(l.id)}
              className={cn(
                'relative flex h-full items-center rounded-[20px] px-4 font-display text-lg font-semibold tracking-wider uppercase',
                active === l.id ? 'text-marker' : 'text-white',
              )}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
