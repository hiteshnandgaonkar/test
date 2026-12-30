import Section from './Section';
import Reveal from './Reveal';
import { BLACK_HOLES } from '@/lib/data';

export default function BlackHolesSection() {
  return (
    <Section id="blackholes" kicker="Chapter 03 — Gravity’s Abyss" title="Black Holes:" highlight="Where Physics Bends"
      lead="Predicted by Schwarzschild in 1916 as a solution to Einstein’s field equations, black holes were imaged for the first time in 2019 by the Event Horizon Telescope — capturing M87*, a 6.5-billion-solar-mass monster.">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {BLACK_HOLES.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.05}>
            <div className="glass rounded-2xl p-7 transition hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_18px_50px_rgba(0,0,0,.5)]">
              <span className="text-3xl block mb-3">{b.icon}</span>
              <h3 className="font-display text-base tracking-wide mb-2.5 text-white">{b.title}</h3>
              <p className="text-stellar/68 text-[.96rem]">{b.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
