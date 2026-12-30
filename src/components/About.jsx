import sleepingSign from "../assets/sign-sleeping-red.webp";
import { site } from "../data/site";
import Roadmap from "./Roadmap";
import { Container, SectionTitle, Sign } from "./ui";

const info = [
  ["Name", `${site.name} ${site.surname}`],
  ["Origin", site.origin],
  ["Based in", site.city],
  ["Studying", "Software Development"],
  ["Year", "2nd Year"],
  ["Vibes", "Music · Code · Life"],
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Who's driving" title="About me" />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* personal first, professional last */}
          <div
            data-build="about-text"
            className="sheet max-w-[66ch] space-y-5 p-5 text-lg text-ink-soft [&_strong]:font-semibold [&_strong]:text-ink sm:p-7">
            <p className="text-2xl leading-snug text-ink sm:text-[28px]">
              I'm <strong>{site.name}</strong>, from{" "}
              <strong>Limpopo, Louis Trichardt</strong>
            </p>
            <p>
              Growing up there meant finding my own way, making do with what I
              had and figuring things out as I went. That habit never left me.
            </p>
            <div className="flex items-center gap-5 sm:gap-7">
              <p className="min-w-0 flex-1">
                <strong>I'm a big music lover.</strong> Especially those
                late-night listening sessions hit different. Good beats in my
                ears and a mind that always wants to build something.
              </p>
              <img
                data-build="about-sign"
                src={sleepingSign}
                alt="Road sign of a stick figure fast asleep"
                width="670"
                height="619"
                loading="lazy"
                className="w-28 shrink-0 -rotate-6 sm:w-40"
              />
            </div>
            <p>
              Somewhere between the beats and the books, code became the way I
              build. Today I'm a{" "}
              <strong>second-year Software Development student</strong> in{" "}
              <strong>Pretoria</strong>, learning databases, systems design and
              security by making real things. When I code I move with intention.
            </p>
          </div>

          <Sign data-build="about-details" tone="service" className="self-start p-7">
            <p className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span aria-hidden="true">ℹ</span> Driver details
            </p>
            <dl>
              {info.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-t border-paper/30 py-2.5"
                >
                  <dt className="font-mono text-[11px] tracking-[0.16em] text-paper/70 uppercase">
                    {label}
                  </dt>
                  <dd className="text-right font-display text-xl font-semibold tracking-wide uppercase">
                    {value}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 border-t border-paper/30 pt-3">
                <dt className="font-mono text-[11px] tracking-[0.16em] text-paper/70 uppercase">
                  Status
                </dt>
                <dd className="flex items-center gap-2 rounded-sm bg-marker px-2 py-0.5 font-display text-lg font-bold tracking-wide text-ink uppercase">
                  Open to internships
                </dd>
              </div>
            </dl>
          </Sign>
        </div>

        <ul data-build="about-points" className="mt-10 grid gap-6 md:grid-cols-3">
          {site.points.map((point) => (
            <li key={point.title} className="sheet border-t-8 border-marker p-6">
              <h3 className="font-display text-2xl leading-tight font-bold tracking-wide uppercase">{point.title}</h3>
              <p className="mt-2 text-ink-soft">{point.text}</p>
            </li>
          ))}
        </ul>

        <Roadmap />
      </Container>
    </section>
  );
}
