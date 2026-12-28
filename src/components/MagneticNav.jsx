import { useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MagneticNav({ sections }) {
  const btnRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < 80) {
        const pull = (80 - dist) / 80;
        btn.style.transform = `translate(${(e.clientX - cx) * pull * 0.4}px, ${(e.clientY - cy) * pull * 0.4}px)`;
      } else {
        btn.style.transform = 'translate(0,0)';
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div className="fixed top-5 right-5 z-[60]">
        <button
          ref={btnRef}
          onClick={() => setOpen((o) => !o)}
          className="transition-transform duration-200 ease-out w-12 h-12 flex items-center justify-center border border-white/20 bg-black/60 backdrop-blur chamfer text-white hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center scanlines">
          <nav className="flex flex-col gap-2">
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 font-heading text-4xl md:text-6xl text-white/70 hover:text-white transition-colors"
              >
                <span className="font-mono text-sm text-[#1D4ED8]">{String(i + 1).padStart(2, '0')}</span>
                <span className="glitch" data-text={s.label}>{s.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}