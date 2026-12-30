import Section from './Section';
import Reveal from './Reveal';
import { ORIGINS } from '@/lib/data';

export default function OriginsSection() {
  return (
    <Section id="origins" kicker="Chapter 01 — Cosmogeny" title="Origins of" highlight="Space, Time & Everything"
      lead="The story begins not with an explosion in space — but with the explosion of space itself. Each epoch is supported by observational evidence: the expansion of galaxies, the cosmic microwave background, and the abundance of light elements.">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {ORIGINS.map((o, i) => (
          <Reveal key={o.title} delay={i * 0.05}>
            <div className="group glass rounded-2xl p-7 transition hover:-translate-y-1.5 hover:border-cyan/45 hover:shadow-[0_18px_50px_rgba(0,0,0,.5)]">
              <span className="text-3xl block mb-3">{o.icon}</span>
              <span className="font-mono text-[.7rem] text-gold tracking-[2px] block mb-2">{o.era}</span>
              <h3 className="font-display text-base tracking-wide mb-2.5 text-white">{o.title}</h3>
              <p className="text-stellar/68 text-[.96rem]">{o.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
