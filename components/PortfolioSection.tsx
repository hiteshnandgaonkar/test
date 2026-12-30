import Section from './Section';
import Reveal from './Reveal';

const CARDS = [
  { icon: '👨‍🚀', title: 'Introduction', body: '[PLACEHOLDER — Your name] · Aspiring astrophysicist. Write 2–3 sentences about who you are and why the cosmos drives your scientific ambition.' },
  { icon: '🎓', title: 'Academic Background', body: '[PLACEHOLDER] — Degree, institution, expected graduation, relevant coursework (Classical Mechanics, Electromagnetism, Quantum Physics, General Relativity).' },
  { icon: '🔬', title: 'Research Interests', body: '[PLACEHOLDER — edit me] — e.g., galaxy formation in the early universe, compact-object mergers, exoplanet atmospheres, computational astrophysics.' },
  { icon: '📁', title: 'Projects & Publications', body: '[PLACEHOLDER] — Link your real projects, preprints, conference posters, or data-analysis work here. Never list work you have not done.' },
  { icon: '⚙', title: 'Technical Skills', chips: ['PYTHON', 'ASTROPY', 'NUMPY / SCIPY', 'LATEX', 'DATA ANALYSIS', 'ADD YOURS'] },
  { icon: '🌠', title: 'Future Goals', body: '[PLACEHOLDER] — e.g., PhD in observational cosmology; contribute to JWST or LIGO-era multi-messenger astronomy; open-source science tools.' },
];

export default function PortfolioSection() {
  return (
    <Section id="portfolio" kicker="Professional Identity" title="My" highlight="Portfolio"
      lead="A professional astrophysics identity built on honesty — every field below is an editable placeholder awaiting your real achievements.">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <div className="glass rounded-2xl p-7 h-full transition hover:-translate-y-1.5 hover:border-cyan/45">
              <span className="text-3xl block mb-3">{c.icon}</span>
              <h3 className="font-display text-base tracking-wide mb-2.5 text-white">{c.title}</h3>
              {c.body && <p className="text-stellar/68 text-[.96rem]">{c.body}</p>}
              {c.chips && (
                <div className="flex flex-wrap gap-2.5 mt-2">
                  {c.chips.map((ch) => <span key={ch} className="font-mono text-[.72rem] px-4 py-2 rounded-full glass text-cyan tracking-wide">{ch}</span>)}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
