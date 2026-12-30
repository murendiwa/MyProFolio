import { Copy, Mail } from "lucide-react";
import { useState } from "react";
import { site } from "../data/site";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { GlassButton } from "./kokonutui/glass";
import { Container, SectionTitle, Shield, Sign } from "./ui";

const arrow = (
  <span aria-hidden="true" className="font-display text-3xl leading-none">
    ➜
  </span>
);

// round badge that holds each link's icon
const IconBadge = ({ children }) => (
  <span className="flex size-11 shrink-0 sm:size-14 items-center justify-center rounded-lg border-2 border-paper/90">
    {children}
  </span>
);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { email, github, linkedin } = site.contact;

  // Email links are unreliable in some viewers, so the address is always visible and copyable.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email-text"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  };

  const rowClass =
    "flex items-center gap-3 border-t border-paper/30 py-4 first:border-t-0 sm:gap-4";
  const label =
    "font-mono text-[11px] tracking-[0.18em] text-paper/70 uppercase";
  const value =
    "font-display text-[clamp(18px,4.6vw,34px)] leading-tight font-bold tracking-wide break-words";

  return (
    <section id="contact" className="py-16 sm:py-24">
      <Container>
        <SectionTitle kicker="Next exit" title="Contact" />

        <Sign data-build="contact-panel" tone="service" className="p-5 sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <Shield>EXIT</Shield>
            <p data-build="contact-lead" className="font-display text-3xl font-bold tracking-wide uppercase">
              Let's connect
            </p>
          </div>
          <p className="mb-6 max-w-[56ch] text-lg text-paper/90">
            Hiring interns, or want to talk about something I built? Email is the quickest way to reach me.
          </p>

          <ul data-build="contact-list">
            <li className={rowClass}>
              <IconBadge>
                <Mail className="size-7" aria-hidden="true" />
              </IconBadge>
              <div className="min-w-0 flex-1">
                <p className={label}>Email</p>
                <a
                  id="email-text"
                  href={`mailto:${email}`}
                  className={`${value} hover:text-marker`}
                >
                  {email.split("@")[0]}
                  <wbr />@{email.split("@")[1]}
                </a>
              </div>
              <GlassButton onClick={copyEmail} icon={Copy} className="dark shrink-0 max-sm:px-3.5">
                <span aria-live="polite" className="max-sm:sr-only">{copied ? "Copied" : "Copy"}</span>
              </GlassButton>
            </li>

            <li>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className={`${rowClass} hover:text-marker`}
              >
                <IconBadge>
                  <GitHubIcon />
                </IconBadge>
                <div className="min-w-0 flex-1">
                  <p className={label}>GitHub</p>
                  <p className={value}>{github.replace("https://github.com/", "")}</p>
                </div>
                {arrow}
              </a>
            </li>

            <li>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className={`${rowClass} hover:text-marker`}
              >
                <IconBadge>
                  <LinkedInIcon />
                </IconBadge>
                <div className="min-w-0 flex-1">
                  <p className={label}>LinkedIn</p>
                  <p className={value}>Murendiwa Matari</p>
                </div>
                {arrow}
              </a>
            </li>
          </ul>
        </Sign>
      </Container>
    </section>
  );
}
