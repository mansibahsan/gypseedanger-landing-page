import { Youtube, Gamepad2, Mail } from 'lucide-react';

const SOCIALS = [
  { label: 'YOUTUBE', handle: '@gypseedanger_09', url: 'https://youtube.com/@gypseedanger_09' },
  { label: 'FACEBOOK', handle: 'GypseeDanger Gaming', url: 'https://facebook.com' },
  { label: 'EMAIL', handle: 'business@gypseedanger.gg', url: 'mailto:business@gypseedanger.gg' },
];

export default function CommsHub() {
  return (
    <footer id="contact" className="relative bg-[#050505] border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 scanlines pointer-events-none" />

      {/* Massive type */}
      <div className="relative px-6 md:px-12 pt-20 pb-12">
        <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-6">// 04 — COMMS HUB</div>
        <h2 className="font-heading leading-[0.8] text-white text-[clamp(3rem,15vw,15vw)]">
          JOIN THE <span className="text-[#1D4ED8] text-glow-red">SQUAD</span>
        </h2>
      </div>

      <div className="relative px-6 md:px-12 pb-12 grid md:grid-cols-2 gap-12">
        {/* Left: pitch */}
        <div>
          <p className="text-white/60 text-base md:text-lg max-w-md leading-relaxed">
            Sponsorships, collabs, or team inquiries. Open the channel — let's build something that hits.
          </p>
          <a
            href="mailto:business@gypseedanger.gg"
            className="mt-8 inline-flex items-center gap-3 border border-white/20 text-white px-6 py-3 chamfer hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:glow-red transition-all font-heading text-sm"
          >
            <Mail size={16} />
            INITIATE CONTACT
          </a>
        </div>

        {/* Right: social links with glitch */}
        <div className="md:justify-self-end w-full md:max-w-sm">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 hover:pl-3 transition-all duration-300"
                >
                  <div>
                    <div className="font-mono text-[10px] text-white/40 tracking-widest">{s.label}</div>
                    <div className="font-heading text-lg text-white glitch" data-text={s.handle}>
                      {s.handle}
                    </div>
                  </div>
                  <span className="text-[#1D4ED8] opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xl">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 px-6 md:px-12 py-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1D4ED8] flex items-center justify-center chamfer">
            <Gamepad2 size={16} className="text-[#050505]" />
          </div>
          <span className="font-heading text-sm text-white">GYPSEE DANGER</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#1D4ED8] rounded-full animate-pulse" />
            SYSTEMS ONLINE
          </span>
          <span>© 2026 GYPSEEDANGER</span>
        </div>
        <a
          href="https://youtube.com/@gypseedanger_09"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/40 hover:text-[#1D4ED8] transition-colors"
          aria-label="YouTube"
        >
          <Youtube size={18} />
        </a>
      </div>
    </footer>
  );
}