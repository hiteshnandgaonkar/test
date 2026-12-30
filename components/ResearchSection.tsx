import Section from './Section';
import Reveal from './Reveal';
import { RESEARCH } from '@/lib/data';

export default function ResearchSection() {
  return (
    <Section id="research" kicker="Chapter 04 — Fundamental Physics" title="Scientific" highlight="Research & Equations"
      lead="The mathematics that describes the cosmos — from beginner intuition to the equations of general relativity.">
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {RESEARCH.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.05}>
            <div className="glass rounded-2xl p-7">
              <h3 className="font-display text-base tracking-wide mb-4 text-white">{r.title}</h3>
              <div className="eq">{r.eq}</div>
              <p className="text-stellar/60 text-[.9rem] mt-4">{r.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
