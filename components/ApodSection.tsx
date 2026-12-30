'use client';
import { useEffect, useState } from 'react';
import Section from './Section';
import Reveal from './Reveal';

type Apod = { title: string; explanation: string; url: string; media_type: string; hdurl?: string; date?: string };

export default function ApodSection() {
  const [data, setData] = useState<Apod | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY';
    fetch(`https://api.nasa.gov/planetary/apod?api_key=${key}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData)
      .catch(() => setError(true));
  }, []);

  return (
    <Section id="apod" kicker="Chapter 08 — Live Data" title="Astronomy Picture" highlight="of the Day"
      lead="Pulled directly from NASA’s APOD service each time you load this page. This is live data; all other sections are curated static content.">
      <div className="mb-4 inline-flex items-center gap-2 font-mono text-[.68rem] text-[#4dff9d] tracking-[2px]">
        <span className="w-2 h-2 rounded-full bg-[#4dff9d] animate-pulseSoft" /> LIVE — NASA API
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden border border-white/15 min-h-[340px] flex items-center justify-center bg-navy">
          {data?.media_type === 'image' && <img src={data.hdurl || data.url} alt={data.title} className="w-full h-full object-cover" loading="lazy" />}
          {data?.media_type === 'video' && <iframe src={data.url} title={data.title} allowFullScreen className="w-full h-[340px]" />}
          {!data && !error && <span className="font-mono text-stellar/40">ESTABLISHING UPLINK…</span>}
          {error && <span className="font-mono text-stellar/40 p-8 text-center">UPLINK LIMITED — NASA API rate exceeded. Add your own key in .env.local.</span>}
        </div>
        <div className="glass rounded-2xl p-7">
          <h3 className="font-display text-xl text-white mb-3">{data?.title ?? 'Loading…'}</h3>
          <p className="text-stellar/70 text-[.96rem] max-h-[300px] overflow-y-auto">{data?.explanation ?? ''}</p>
          <p className="font-mono text-[.75rem] text-stellar/45 mt-4">Source: api.nasa.gov/apod</p>
        </div>
      </div>
    </Section>
  );
}
