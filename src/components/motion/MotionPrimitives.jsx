import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Unified cinematic easing curve (smooth exponential settle)
export const CINEMA_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = { once: true, amount: 0.2 };

/**
 * Masked line-by-line section heading reveal.
 */
export function RevealHeading({ eyebrow, title, description, rightSlot, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, ease: CINEMA_EASE }}
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}
    >
      <div>
        {eyebrow && (
          <div className="overflow-hidden mb-3">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, ease: CINEMA_EASE }}
              className="font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE]"
            >
              {eyebrow}
            </motion.div>
          </div>
        )}
        <div className="overflow-hidden pb-1">
          <motion.h2
            initial={{ y: '65%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, delay: 0.06, ease: CINEMA_EASE }}
            className="font-heading font-bold text-3xl sm:text-5xl text-[#F4F6FA] tracking-[-0.03em] leading-none"
          >
            {title}
          </motion.h2>
        </div>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.14, ease: CINEMA_EASE }}
            className="mt-3 max-w-xl text-sm sm:text-base text-[#9BA3B4] leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>
      {rightSlot}
    </motion.div>
  );
}

/**
 * Interactive glass surface with a soft cursor-tracking spotlight sheen.
 */
export function SpotlightCard({
  children,
  accent = '#22D3EE',
  className = '',
  onClick,
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onClick={onClick}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={handleMove}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Soft radial light tracking cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, ${accent}26 0%, transparent 65%)`,
        }}
      />
      {children}
    </Component>
  );
}

/**
 * Gentle desktop-only micro-tilt container (±3deg) with smooth spring reset.
 */
export function TiltCard({ children, className = '', maxTilt = 3.2 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth milestone count-up when scrolled into view (supports suffixes like "+" or "K+").
 */
export function AnimatedCounter({ value, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  // Parse numeric part and suffix/prefix (e.g. "330+" -> 330, "+"; "213K+" -> 213, "K+")
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(match ? 0 : value);

  useEffect(() => {
    if (!inView || !match) return;
    // Skip counting up year values from 0 — start near 2000 for classy feel
    const start = target >= 1900 && target <= 2100 ? target - 22 : 0;
    const duration = 1100;
    const t0 = performance.now();

    let rafId;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (target - start) * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, suffix]);

  return (
    <span ref={ref} className={className}>
      {match ? `${display}${suffix}` : value}
    </span>
  );
}

// Deterministic positions/timings so particles never jump on re-render
const MOTES = [
  { left: '8%',  size: 3, dur: 15, delay: 0,   drift: 22, color: '#22D3EE', opacity: 0.34 },
  { left: '16%', size: 2, dur: 19, delay: 3,   drift: -18, color: '#A5B4FC', opacity: 0.28 },
  { left: '24%', size: 3, dur: 17, delay: 6,   drift: 16, color: '#7C6BF0', opacity: 0.3 },
  { left: '33%', size: 2, dur: 22, delay: 1.5, drift: -24, color: '#22D3EE', opacity: 0.22 },
  { left: '42%', size: 4, dur: 20, delay: 4.5, drift: 14, color: '#A5B4FC', opacity: 0.2 },
  { left: '51%', size: 2, dur: 16, delay: 2,   drift: -16, color: '#22D3EE', opacity: 0.32 },
  { left: '60%', size: 3, dur: 21, delay: 7,   drift: 26, color: '#7C6BF0', opacity: 0.25 },
  { left: '69%', size: 2, dur: 18, delay: 0.8, drift: -20, color: '#22D3EE', opacity: 0.28 },
  { left: '77%', size: 3, dur: 16, delay: 5,   drift: 18, color: '#A5B4FC', opacity: 0.26 },
  { left: '85%', size: 2, dur: 23, delay: 3.2, drift: -14, color: '#7C6BF0', opacity: 0.3 },
  { left: '92%', size: 3, dur: 19, delay: 6.5, drift: 20, color: '#22D3EE', opacity: 0.24 },
  { left: '12%', size: 2, dur: 24, delay: 9,   drift: 12, color: '#7C6BF0', opacity: 0.22 },
  { left: '47%', size: 3, dur: 18, delay: 8,   drift: -22, color: '#22D3EE', opacity: 0.2 },
  { left: '73%', size: 2, dur: 20, delay: 10,  drift: 15, color: '#A5B4FC', opacity: 0.25 },
];

/**
 * Sparse, low-opacity floating dust motes for atmospheric depth in the Hero.
 */
export function AmbientParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      {MOTES.map((m, i) => (
        <motion.span
          key={i}
          initial={{ y: '105vh', x: 0, opacity: 0 }}
          animate={{
            y: '-10vh',
            x: [0, m.drift, 0],
            opacity: [0, m.opacity, m.opacity, 0],
          }}
          transition={{
            duration: m.dur,
            delay: m.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-0 rounded-full will-change-transform"
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            backgroundColor: m.color,
            boxShadow: `0 0 ${m.size * 4}px ${m.color}`,
          }}
        />
      ))}
    </div>
  );
}
