import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function Section({
  id, kicker, title, highlight, lead, children,
}: {
  id: string; kicker: string; title: string; highlight?: string; lead?: string; children: ReactNode;
}) {
  return (
    <section id={id} className="relative px-[6vw] py-[110px]">
      <Reveal><div className="font-mono text-cyan text-[.78rem] tracking-[4px] uppercase mb-3">// {kicker}</div></Reveal>
      <Reveal>
        <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold tracking-wide mb-4">
          {title} {highlight && <em className="not-italic bg-gradient-to-r from-electric to-cyan bg-clip-text text-transparent">{highlight}</em>}
        </h2>
      </Reveal>
      {lead && <Reveal><p className="max-w-3xl text-stellar/70 text-lg mb-11">{lead}</p></Reveal>}
      {children}
    </section>
  );
}
