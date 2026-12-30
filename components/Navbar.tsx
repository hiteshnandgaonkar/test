'use client';
import { useState } from 'react';
import { NAV_LINKS } from '@/lib/data';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[4vw] py-3.5 glass border-b border-white/10">
      <a href="#home" className="font-display font-black text-lg tracking-[3px] bg-gradient-to-r from-cyan via-electric to-purple bg-clip-text text-transparent">
        COSMO<span className="text-gold">·</span>GENESIS
      </a>
      <button className="md:hidden text-cyan border border-white/15 rounded-lg px-3 py-1.5" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      <ul className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 right-0 flex-col md:flex-row gap-1 bg-void/95 md:bg-transparent p-4 md:p-0 border-b md:border-0 border-white/10`}>
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)} className="block text-[.82rem] font-semibold uppercase tracking-wide text-stellar/70 hover:text-cyan hover:bg-cyan/10 rounded-lg px-3 py-2 transition">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
