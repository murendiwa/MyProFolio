export function Container({ className = '', children }) {
  return (
    <div
      className={`mx-auto w-full max-w-300 pr-[max(20px,env(safe-area-inset-right,0px))] pl-[max(20px,env(safe-area-inset-left,0px))] ${className}`}
    >
      {children}
    </div>
  )
}

const tones = {
  // open sky: the wind shows through
  sky: '',
  white: 'bg-white',
  petal: 'bg-petal',
  ink: 'bg-ink text-white',
}

/** A full-width band. Solid bands slide over the wind, sky bands let it through. */
export function Band({ id, tone = 'white', className = '', children }) {
  return (
    <section id={id} className={`${tones[tone]} py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function Title({ children, className = '' }) {
  return <h2 className={`text-[clamp(38px,5.6vw,68px)] leading-[1.02] font-bold tracking-[-0.02em] ${className}`}>{children}</h2>
}
