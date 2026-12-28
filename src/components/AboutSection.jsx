import { motion } from 'framer-motion';
import { Gamepad2, Sparkles } from 'lucide-react';
import { AnimatedCounter, CINEMA_EASE, TiltCard } from '@/components/motion/MotionPrimitives';
import { ABOUT_SHOTS, CREATOR_STATS, CREATOR_TAGS } from '@/data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#07080B] py-20 sm:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Creator story + tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-3">
              04 · Behind The Controller
            </div>
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-2xl bg-black border border-[#22D3EE]/30 overflow-hidden shrink-0 shadow-[0_0_28px_rgba(124,107,240,0.3)]">
                <img
                  src="/logo.jpg"
                  alt="Gypsee Danger official logo"
                  className="w-full h-full object-cover scale-105 mix-blend-lighten"
                />
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-5xl text-[#F4F6FA] tracking-[-0.03em] leading-[1.02]">
                About Gypsee Danger
              </h2>
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#B4BCCB] leading-relaxed">
              <p>
                Since 2022, Gypsee Danger has been building a curated library of 330+ gameplay uploads —
                diving deep into story-driven worlds like Red Dead Redemption 2, GTA V, Mafia: Definitive Edition,
                Uncharted 4, and Ghost of Tsushima.
              </p>
              <p>
                No clickbait hype, just clean gameplay and cinematic atmosphere: slow burns, sharp gunplay,
                and the unforgettable moments that make single-player games feel like interactive cinema.
              </p>
            </div>

            {/* Focus chips */}
            <div className="mt-7 flex flex-wrap gap-2">
              {CREATOR_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-[#D1D8E6]"
                >
                  <Sparkles size={11} className="text-[#22D3EE]" />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Balanced asymmetric collage of verified working shots */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 grid grid-cols-12 gap-3.5 sm:gap-4"
          >
            <div className="col-span-7">
              <TiltCard maxTilt={2.6} className="h-full">
                <div className="relative h-full rounded-2xl overflow-hidden border border-white/[0.1] aspect-[4/5] bg-[#0F1117] group shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                  <img
                    src={ABOUT_SHOTS[0]}
                    alt="Gypsee Danger featured capture"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#E5E9F0]">
                    <Gamepad2 size={11} className="text-[#22D3EE]" />
                    Featured Capture
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
              <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0F1117] group shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
                <img
                  src={ABOUT_SHOTS[1]}
                  alt="Gypsee Danger gameplay frame"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/40 to-transparent" />
              </div>
              <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0F1117] group shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
                <img
                  src={ABOUT_SHOTS[2]}
                  alt="Gypsee Danger gameplay frame"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/40 to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean milestone strip with count-up animation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1, ease: CINEMA_EASE }}
          className="mt-14 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {CREATOR_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: CINEMA_EASE }}
              className="rounded-2xl glass-panel px-5 py-6 text-center md:text-left hover:border-white/[0.14] transition-colors"
            >
              <div className="font-heading font-bold text-3xl sm:text-4xl text-[#F4F6FA] tracking-tight tabular-nums">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BA3B4]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
