'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Section from './Section';

const Scene = dynamic(() => import('./GalaxyScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[560px] rounded-2xl glass flex items-center justify-center">
      <span className="font-mono text-cyan animate-pulseSoft">INITIALIZING WEBGL RENDERER…</span>
    </div>
  ),
});

export default function GalaxyExplorer() {
  return (
    <Section id="explore" kicker="Chapter 07 — Interactive" title="Navigate the" highlight="Galaxy"
      lead="A procedurally simulated spiral galaxy rendered in real time with WebGL. Drag to rotate, scroll to zoom, and click the glowing hotspots to learn about each region.">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Section>
  );
}
