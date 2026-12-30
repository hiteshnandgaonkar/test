import Section from './Section';
import Reveal from './Reveal';
import { TIMELINE } from '@/lib/data';

export default function TimelineSection() {
  return (
    <Section id="timeline" kicker="Chapter 05 — 13.8 Billion Years" title="The Cosmic" highlight="Timeline">
      <div className="relative max-w-3xl mx-auto mt-6">
        <div className="absolute left-[10px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan via-purple to-gold" />
        {TIMELINE.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.04}>
            <div className="relative pl-16 pb-11 group">
              <span className="absolute left-0 top-1.5 w-[22px] h-[22px] rounded-full bg-navy border-2 border-cyan shadow-[0_0_16px_#37f4e4] group-hover:bg-cyan transition" />
              <span className="font-mono text-gold text-[.74rem] tracking-[2px]">{item.t}</span>
              <h4 className="font-display text-base tracking-wide my-1.5 text-white">{item.title}</h4>
              <p className="text-stellar/66 text-[.94rem] max-w-xl">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
