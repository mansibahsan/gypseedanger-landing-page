import { useEffect, useState } from 'react';

export default function Slideshow({ images, interval = 1000, className = '' }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [images.length, interval]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${idx === i ? 'opacity-100' : 'opacity-0'
            }`}
        />
      ))}
    </div>
  );
}