import { useState } from 'react';
import { motion } from 'framer-motion';
import { Youtube, Facebook, Instagram, Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { CINEMA_EASE, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { CHANNELS, NAV_SECTIONS } from '@/data/portfolioData';

const SOCIALS = [
  {
    label: 'YouTube',
    handle: '@gypseedanger_09',
    url: CHANNELS.youtube,
    Icon: Youtube,
  },
  {
    label: 'Instagram',
    handle: '@gypsee_danger_09',
    url: CHANNELS.instagram,
    Icon: Instagram,
  },
  {
    label: 'Facebook',
    handle: 'gypseedanger',
    url: CHANNELS.facebook,
    Icon: Facebook,
  },
];

export default function CommsHub() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CHANNELS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CHANNELS.email}`;
    }
  };

  return (
    <footer
      id="connect"
      className="relative bg-[#07080B] border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle cobalt bottom horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full blur-[160px] opacity-[0.18] animate-aurora-a"
        style={{ background: 'radial-gradient(circle, #7C6BF0 0%, rgba(34,211,238,0.4) 45%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/[0.08]">
          {/* Left CTA block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
              05 · Connect
            </div>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-[#F4F6FA] tracking-[-0.03em] leading-[0.98]">
              More worlds.
              <br />
              <span className="bg-gradient-to-r from-[#A5B4FC] via-[#7C6BF0] to-[#22D3EE] bg-clip-text text-transparent">
                More stories.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm sm:text-base text-[#9BA3B4] leading-relaxed">
              For collaborations, sponsorships, or just to talk games — reach out on any channel or drop an email below.
            </p>

            {/* Email actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CHANNELS.email}`}
                className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-sm font-semibold transition-all duration-200 shadow-[0_10px_30px_-8px_rgba(124,107,240,0.6)] ring-1 ring-[#22D3EE]/25 hover:-translate-y-0.5"
              >
                <Mail size={15} />
                Say Hello
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full glass-panel glass-panel-hover text-xs font-mono text-[#D1D8E6]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-300">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-[#9BA3B4]" />
                    <span>{CHANNELS.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right: Social cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 lg:col-start-8 flex flex-col gap-3 justify-end"
          >
            {SOCIALS.map(({ label, handle, url, Icon }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: CINEMA_EASE }}
              >
                <SpotlightCard
                  as="a"
                  accent={idx === 1 ? '#A855F7' : '#22D3EE'}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl glass-panel glass-panel-hover"
                >
                  <div className="relative z-20 flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[#D1D8E6] group-hover:bg-[#7C6BF0]/20 group-hover:border-[#22D3EE]/40 group-hover:text-[#22D3EE] transition-colors shrink-0">
                      <Icon size={19} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA3B4]">
                        {label}
                      </div>
                      <div className="font-heading font-semibold text-base text-[#F4F6FA] truncate">
                        {handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="relative z-20 text-[#6C7486] group-hover:text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  />
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-black border border-[#22D3EE]/35 overflow-hidden flex items-center justify-center">
              <img
                src="/logo-mark.png"
                alt="Gypsee Danger emblem"
                className="w-full h-full object-contain p-0.5"
              />
            </div>
            <span className="font-heading font-semibold text-sm text-[#F4F6FA]">
              Gypsee Danger
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-5" aria-label="Footer navigation">
            {NAV_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs text-[#9BA3B4] hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="font-mono text-[11px] text-[#6C7486]">
            © {new Date().getFullYear()} Gypsee Danger
          </div>
        </div>
      </div>
    </footer>
  );
}
