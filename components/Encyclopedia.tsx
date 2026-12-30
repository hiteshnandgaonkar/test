'use client';
import { useMemo, useState } from 'react';
import Section from './Section';
import Reveal from './Reveal';
import EntityModal from './EntityModal';
import { ENTITIES, type Entity } from '@/lib/data';

export default function Encyclopedia() {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<Entity | null>(null);

  const filtered = useMemo(
    () => ENTITIES.filter((e) => (e.t + e.ty + e.d).toLowerCase().includes(q.toLowerCase())),
    [q]
  );

  return (
    <Section id="encyclopedia" kicker="Chapter 02 — Catalogue" title="The Cosmic" highlight="Encyclopedia"
      lead="Search the catalogue of celestial objects and phenomena. Select any entry for its definition, formation, physical properties, and scientific significance.">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="⌕  Search: black hole, pulsar, exoplanet, nebula…"
        aria-label="Search encyclopedia"
        className="w-full max-w-xl mb-9 px-6 py-4 rounded-xl glass text-stellar outline-none focus:border-cyan focus:shadow-[0_0_25px_rgba(55,244,228,.2)] transition placeholder:text-stellar/40"
      />
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((e, i) => (
          <Reveal key={e.t} delay={Math.min(i * 0.03, 0.3)}>
            <button onClick={() => setSelected(e)} className="w-full text-left glass rounded-2xl p-6 transition hover:-translate-y-1.5 hover:border-cyan/45 hover:shadow-[0_18px_50px_rgba(0,0,0,.5)]">
              <span className="text-2xl block mb-2">{e.icon}</span>
              <span className="font-mono text-[.66rem] text-cyan tracking-[2px] uppercase block">{e.ty}</span>
              <h3 className="font-display text-[.95rem] mt-1.5 mb-2 text-white">{e.t}</h3>
              <p className="text-stellar/65 text-[.9rem] line-clamp-3">{e.d}</p>
            </button>
          </Reveal>
        ))}
        {filtered.length === 0 && <p className="text-stellar/50 font-mono col-span-full">No entries match “{q}”.</p>}
      </div>
      <EntityModal entity={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
