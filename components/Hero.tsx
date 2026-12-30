import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-36 pb-16">
      <Reveal><div className="font-mono text-gold tracking-[6px] text-[.8rem] mb-6 animate-pulseSoft">◈ AN OBSERVATORY OF ORIGIN ◈</div></Reveal>
      <Reveal>
        <h1 className="font-display font-black leading-[1.12] tracking-wide max-w-5xl text-[clamp(2rem,5.6vw,4.4rem)] bg-gradient-to-b from-white via-[#9db4ff] to-purple bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(45,108,255,.35)]">
          THE UNIVERSE IS MORE<br />THAN WHAT WE SEE
        </h1>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="max-w-2xl text-stellar/70 text-lg md:text-xl my-8">
          13.8 billion years ago, energy became matter, space became real, and time began its irreversible arrow.
          An interactive journey from the first instant of the Big Bang to the dark, accelerating cosmos of today.
        </p>
      </Reveal>
      <Reveal delay={0.3}>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#explore" className="font-display text-sm tracking-[2px] uppercase font-semibold px-8 py-4 rounded-xl bg-gradient-to-r from-electric to-purple text-white shadow-[0_0_30px_rgba(45,108,255,.45)] hover:-translate-y-1 hover:shadow-[0_0_50px_rgba(109,59,191,.7)] transition">Explore the Universe</a>
          <a href="#origins" className="font-display text-sm tracking-[2px] uppercase font-semibold px-8 py-4 rounded-xl glass text-cyan hover:border-cyan hover:shadow-[0_0_25px_rgba(55,244,228,.3)] transition">Discover the Origins</a>
        </div>
      </Reveal>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stellar/40 text-2xl animate-bob">▾</div>
    </section>
  );
}
