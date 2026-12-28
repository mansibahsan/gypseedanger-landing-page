import { Image } from '@/components/ui/image';

const SHOTS = [
  'https://yt3.ggpht.com/-SGWWQMk5otVjJIHgeiFXUoWAzC8cNG7Jl_VXmAAnx9uFyLeiGY26LyIp3QZtU-Q1-gw6eFZfNP3=s640-c-fcrop64=1,38000000c7ffffff-rw-nd-v1',
  'https://yt3.ggpht.com/JrGEDQesQpwnvajHZEd2RF0EkEKN4nFGoOFnqrdhzQP9SWUx8Ybu5a5BwJ3YsVymw7oSDTD2QPKdaNo=s640-c-fcrop64=1,38000000c7ffffff-rw-nd-v1',
  'https://yt3.ggpht.com/aadRjh8FnqU1ddeCZa0YklTfFgJd4FiZ-IwBwEpoUA196E-Ko0dt12pr4hK4uqjYb3uoA35u3aEm1Q=s640-c-fcrop64=1,38000000c7ffffff-rw-nd-v1',
];

const MINI_STATS = [
  { value: '330+', label: 'VIDEOS' },
  { value: '213K+', label: 'VIEWS' },
  { value: '5', label: 'TITLES' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 hud-grid opacity-40" />
      <div className="absolute inset-0 scanlines pointer-events-none" />

      <div className="relative px-6 md:px-12">
        <div className="mb-12">
          <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-3">// 03 — ABOUT THE OPERATOR</div>
          <h2 className="font-heading text-4xl md:text-7xl text-white leading-none">
            ABOUT <span className="text-[#1D4ED8]">GYPSEE DANGER</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
          <div className="space-y-5 text-white/70 text-sm md:text-base leading-relaxed">
            <p>
              GypseeDanger is a competitive gamer and cinematic content creator based in the United States. Since 2022,
              the channel has built a library of 330+ gameplay drops — deep, story-driven runs through titles like
              Red Dead Redemption 2, GTA V, Mafia Definitive Edition, Uncharted 4, and Ghost of Tsushima.
            </p>
            <p>
              Every upload is tuned for atmosphere and momentum: clean gunplay, tactical decision-making, and the kind
              of clutch moments that turn a campaign into a highlight reel. Raw skill meets cinematic storytelling —
              one mission at a time.
            </p>

            <div className="pt-4 flex gap-8">
              {MINI_STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl md:text-3xl text-[#1D4ED8]">{s.value}</div>
                  <div className="font-mono text-[10px] text-white/40 tracking-widest mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {SHOTS.map((src, i) => (
              <div key={i} className="relative overflow-hidden chamfer aspect-[3/4] group">
                <Image
                  src={src}
                  alt={`GypseeDanger in-game screenshot ${i + 1}`}
                  fittingType="fill"
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}