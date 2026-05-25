'use client';

import { useState, useEffect } from 'react';

const images = [
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
];

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  return (
    /* Fills the entire 360px grid cell — no DashboardCard wrapper */
    <div className="relative w-full h-full overflow-hidden rounded-2xl border border-stone-200 shadow-sm group">
      {/* Full-bleed images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={image}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      {/* Overlaid controls */}
      <div className="absolute bottom-4 left-0 right-0 flex items-center justify-between px-5 z-10">
        <div className="flex gap-1.5 items-center">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => { setCurrent(index); setIsAutoPlay(false); }}
              className={`rounded-full transition-all duration-300 ${
                index === current ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="text-white/80 hover:text-white text-xs bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full transition-colors"
        >
          {isAutoPlay ? '⏸' : '▶'}
        </button>
      </div>
    </div>
  );
}
