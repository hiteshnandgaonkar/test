export default function Footer() {
  return (
    <footer className="text-center px-[6vw] py-12 border-t border-white/10 text-stellar/40 text-[.85rem] font-mono tracking-wide">
      COSMOGENESIS © {new Date().getFullYear()} — Built with scientific reverence.
      <br /><br />
      Live data: <a href="https://api.nasa.gov" target="_blank" rel="noopener" className="text-cyan hover:underline">NASA Open APIs</a> ·
      Imagery courtesy NASA/ESA/CSA · Sources: Planck Collaboration, EHT Collaboration, LIGO/Virgo
    </footer>
  );
}
