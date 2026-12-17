import React, { useEffect, useRef } from 'react';

interface SpotlightPhotoProps {
  normalPhotoUrl?: string;
  heroPhotoUrl?: string;
  accentColor?: string;
}

export const SpotlightPhoto: React.FC<SpotlightPhotoProps> = ({
  normalPhotoUrl,
  heroPhotoUrl,
  accentColor = '#2f7bff',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const ring = ringRef.current;
    if (!container || !ring) return;

    const target = { x: 0, y: 0, r: 0 };
    const current = { x: 0, y: 0, r: 0 };
    let running = false;
    let rafId: number | null = null;

    const loop = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      current.r += (target.r - current.r) * 0.18;

      container.style.setProperty('--x', `${current.x.toFixed(1)}px`);
      container.style.setProperty('--y', `${current.y.toFixed(1)}px`);
      container.style.setProperty('--r', `${Math.max(0, current.r).toFixed(1)}px`);
      ring.style.opacity = current.r > 2 ? '1' : '0';

      if (
        Math.abs(target.r - current.r) +
          Math.abs(target.x - current.x) +
          Math.abs(target.y - current.y) >
        0.5
      ) {
        rafId = requestAnimationFrame(loop);
      } else {
        running = false;
        rafId = null;
      }
    };

    const aim = (e: PointerEvent, ratio: number) => {
      const rect = container.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.r = rect.width * ratio;

      if (current.r < 1) {
        current.x = target.x;
        current.y = target.y;
      }
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => aim(e, e.buttons ? 0.32 : 0.2);
    const onPointerDown = (e: PointerEvent) => aim(e, 0.32);
    const onPointerLeave = () => {
      target.r = 0;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointercancel', onPointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointercancel', onPointerLeave);
    };
  }, []);

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage:
      'radial-gradient(circle var(--r) at var(--x) var(--y), #000 98%, transparent)',
    maskImage:
      'radial-gradient(circle var(--r) at var(--x) var(--y), #000 98%, transparent)',
  };

  return (
    <div
      ref={containerRef}
      id="photo"
      className="relative mx-auto mb-2.5 mt-6 md:mt-0 aspect-[3/4] w-[min(66vw,250px)] md:w-full md:max-w-[440px] cursor-crosshair overflow-hidden rounded-[18px] md:rounded-[24px] bg-[#141826]"
      style={
        {
          '--r': '0px',
          '--x': '50%',
          '--y': '45%',
          touchAction: 'none',
        } as React.CSSProperties
      }
    >
      {/* Base Layer */}
      {normalPhotoUrl ? (
        <img
          src={normalPhotoUrl}
          alt="Sitting by the water"
          draggable={false}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 450 600"
          className="absolute inset-0 h-full w-full"
          aria-label="Evening lakeside illustration"
        >
          <defs>
            <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#101526" />
              <stop offset="55%" stopColor="#1d2742" />
              <stop offset="100%" stopColor="#263352" />
            </linearGradient>
            <linearGradient id="waterNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#151e34" />
              <stop offset="100%" stopColor="#090c14" />
            </linearGradient>
          </defs>
          <rect width="450" height="390" fill="url(#skyNight)" />
          <circle cx="330" cy="115" r="34" fill="#dbe7ff" fillOpacity="0.85" />
          <path
            d="M0 330 Q120 270 230 315 T450 295 L450 390 L0 390 Z"
            fill="#151b2d"
          />
          <rect y="388" width="450" height="212" fill="url(#waterNight)" />
          {/* Moon reflection */}
          <ellipse cx="330" cy="440" rx="28" ry="6" fill="#dbe7ff" fillOpacity="0.22" />
          <ellipse cx="326" cy="465" rx="18" ry="4" fill="#dbe7ff" fillOpacity="0.14" />
          {/* Dock & silhouette */}
          <rect x="65" y="425" width="160" height="14" rx="3" fill="#0d101b" />
          <rect x="90" y="439" width="10" height="70" fill="#090b13" />
          <rect x="195" y="439" width="10" height="70" fill="#090b13" />
          <circle cx="155" cy="368" r="20" fill="#0d101b" />
          <path d="M128 426 C132 390, 178 390, 182 426 Z" fill="#0d101b" />
        </svg>
      )}

      {/* Reveal Layer */}
      {heroPhotoUrl ? (
        <img
          src={heroPhotoUrl}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          style={maskStyle}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 450 600"
          style={maskStyle}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skyHero" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="50%" stopColor="#2f7bff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="waterHero" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="450" height="390" fill="url(#skyHero)" />
          <circle cx="330" cy="115" r="48" fill="#fef08a" />
          <circle cx="330" cy="115" r="76" fill="#fef08a" fillOpacity="0.22" />
          <path
            d="M0 330 Q120 270 230 315 T450 295 L450 390 L0 390 Z"
            fill="#1e1b4b"
          />
          <rect y="388" width="450" height="212" fill="url(#waterHero)" />
          <ellipse cx="330" cy="440" rx="44" ry="8" fill="#fef08a" fillOpacity="0.45" />
          <ellipse cx="326" cy="468" rx="28" ry="5" fill="#fef08a" fillOpacity="0.3" />
          {/* Dock & vibrant figure */}
          <rect x="65" y="425" width="160" height="14" rx="3" fill="#172554" />
          <rect x="90" y="439" width="10" height="70" fill="#0f172a" />
          <rect x="195" y="439" width="10" height="70" fill="#0f172a" />
          <circle cx="155" cy="368" r="20" fill="#fde047" />
          <path d="M128 426 C132 390, 178 390, 182 426 Z" fill="#60a5fa" />
        </svg>
      )}

      {/* Spotlight Ring */}
      <div
        ref={ringRef}
        id="ring"
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full opacity-0"
        style={{
          width: 'calc(var(--r) * 2)',
          height: 'calc(var(--r) * 2)',
          left: 'calc(var(--x) - var(--r))',
          top: 'calc(var(--y) - var(--r))',
          border: `2px solid ${accentColor}`,
          boxShadow: `0 0 18px ${accentColor}`,
        }}
      />
    </div>
  );
};
