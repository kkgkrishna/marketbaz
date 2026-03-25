import { useState, useEffect, useCallback } from "react";
import { BANNERS } from "../data";

export default function HeroSlider({ setPage }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % BANNERS.length), []);
  const prev = () => setCurrent((c) => (c - 1 + BANNERS.length) % BANNERS.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next, paused]);

  const banner = BANNERS[current];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl"
      style={{ minHeight: 260 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slide */}
      <div
        key={current}
        className={`bg-gradient-to-br ${banner.bg} relative flex flex-col md:flex-row items-center justify-between px-8 md:px-14 py-10 md:py-14 gap-6 min-h-[260px] animate-fade-up`}
      >
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute -bottom-16 right-32 w-48 h-48 bg-white/5 rounded-full" />
          <div className="absolute top-8 right-64 w-20 h-20 bg-white/5 rounded-full" />
        </div>

        {/* Text */}
        <div className="relative z-10 max-w-lg">
          <span className={`inline-block text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 ${banner.accent} mb-3`}>
            {banner.badge}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-3">
            {banner.title}
          </h2>
          <p className="text-white/75 text-sm md:text-base mb-6 leading-relaxed">
            {banner.subtitle}
          </p>
          <button
            onClick={() => setPage(banner.category)}
            className={`${banner.btnBg} font-bold px-6 py-2.5 rounded-xl text-sm transition-all hover:scale-105 shadow-lg`}
          >
            {banner.cta} →
          </button>
        </div>

        {/* Emoji */}
        <div className="relative z-10 text-7xl md:text-9xl opacity-90 select-none animate-pulse-slow">
          {banner.emoji}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`slider-dot ${i === current ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
