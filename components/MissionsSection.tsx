import Section from './Section';
import Reveal from './Reveal';
import { MISSIONS } from '@/lib/data';

export default function MissionsSection() {
  return (
    <Section id="missions" kicker="Chapter 06 — Human Exploration" title="Missions &" highlight="Discoveries"
      lead="The machines and minds that extended human sight to the edge of time.">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {MISSIONS.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.05}>
            <div className="glass rounded-2xl p-7 transition hover:-translate-y-1.5 hover:border-cyan/45 hover:shadow-[0_18px_50px_rgba(0,0,0,.5)]">
              <span className="text-3xl block mb-3">{m.icon}</span>
              <h3 className="font-display text-base tracking-wide mb-2.5 text-white">{m.title}</h3>
              <p className="text-stellar/68 text-[.96rem]">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
