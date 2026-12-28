import { useEffect, useState } from 'react';

export default function ScrollProgress({ sections }) {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      const mid = scrollTop + window.innerHeight / 2;
      let idx = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) idx = i;
      });
      setActiveIndex(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  return (
    <div className="fixed right-0 top-0 z-50 h-screen w-10 hidden lg:flex flex-col items-center justify-center gap-3 pointer-events-none">
      <div className="relative h-64 w-[2px] bg-white/10">
        <div
          className="absolute top-0 left-0 w-full bg-[#1D4ED8]"
          style={{ height: `${progress}%`, boxShadow: '0 0 12px #1D4ED8' }}
        />
        {sections.map((s, i) => (
          <div
            key={s.id}
            className="absolute -left-[9px] w-5 h-5 flex items-center justify-center"
            style={{ top: `${(i / (sections.length - 1)) * 100}%` }}
          >
            <span
              className={`font-mono text-[9px] transition-colors duration-300 ${i === activeIndex ? 'text-[#1D4ED8]' : 'text-white/30'
                }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={`block w-1.5 h-1.5 rotate-45 transition-all duration-300 ${i === activeIndex ? 'bg-[#1D4ED8] scale-150' : 'bg-white/30'
                }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}