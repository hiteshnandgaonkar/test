'use client';
import Section from './Section';
import Reveal from './Reveal';

export default function ContactSection() {
  return (
    <Section id="contact" kicker="Establish Communication" title="Make" highlight="Contact"
      lead="Open to research collaboration, internships, and conversations about the universe.">
      <Reveal>
        <form
          onSubmit={(e) => { e.preventDefault(); alert('Form is a placeholder — connect it to Formspree, EmailJS, or your own backend.'); }}
          className="grid gap-4 max-w-xl">
          <input type="text" placeholder="Your name" required aria-label="Name" className="glass rounded-xl px-5 py-4 outline-none focus:border-cyan focus:shadow-[0_0_20px_rgba(55,244,228,.15)] transition placeholder:text-stellar/40" />
          <input type="email" placeholder="Your email" required aria-label="Email" className="glass rounded-xl px-5 py-4 outline-none focus:border-cyan focus:shadow-[0_0_20px_rgba(55,244,228,.15)] transition placeholder:text-stellar/40" />
          <textarea rows={5} placeholder="Your message" required aria-label="Message" className="glass rounded-xl px-5 py-4 outline-none focus:border-cyan focus:shadow-[0_0_20px_rgba(55,244,228,.15)] transition placeholder:text-stellar/40 resize-none" />
          <button type="submit" className="font-display text-sm tracking-[2px] uppercase font-semibold px-8 py-4 rounded-xl bg-gradient-to-r from-electric to-purple text-white shadow-[0_0_30px_rgba(45,108,255,.45)] hover:-translate-y-1 transition">Transmit Message</button>
        </form>
      </Reveal>
    </Section>
  );
}
