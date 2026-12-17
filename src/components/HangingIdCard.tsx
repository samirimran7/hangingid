import React, { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
  px: number;
  py: number;
}

interface HangingIdCardProps {
  name: string;
  title?: string;
  idPhotoUrl?: string;
  accentColor?: string;
  swingKey?: number;
}

const SEGMENTS = 12;
const DESKTOP_SEGMENT_LENGTH = 17;
const MOBILE_SEGMENT_LENGTH = 13;
const GRAVITY = 0.56;
const FIXED_STEP_MS = 1000 / 60;
const ENTRANCE_MS = 900;
const START_ANCHOR_Y = -440;

function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function buildSmoothPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = ((pts[i].x + pts[i + 1].x) * 0.5).toFixed(2);
    const my = ((pts[i].y + pts[i + 1].y) * 0.5).toFixed(2);
    d += ` Q${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

export const HangingIdCard: React.FC<HangingIdCardProps> = ({
  name,
  title = '',
  idPhotoUrl,
  accentColor = '#2f7bff',
  swingKey = 0,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const strapRef = useRef<SVGPathElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const physicsRef = useRef<{
    points: Point[];
    prevPoints: Array<{ x: number; y: number }>;
    dragOffset: { x: number; y: number } | null;
    running: boolean;
    restFrames: number;
    rafId: number | null;
    lastTime: number;
    accumulator: number;
    entranceElapsed: number;
    anchorY: number;
    cardAngle: number;
    prevCardAngle: number;
    cardAngVel: number;
    smoothTipVx: number;
    prevSmoothTipVx: number;
    segLen: number;
  }>({
    points: [],
    prevPoints: [],
    dragOffset: null,
    running: false,
    restFrames: 0,
    rafId: null,
    lastTime: 0,
    accumulator: 0,
    entranceElapsed: 0,
    anchorY: 0,
    cardAngle: 0,
    prevCardAngle: 0,
    cardAngVel: 0,
    smoothTipVx: 0,
    prevSmoothTipVx: 0,
    segLen: DESKTOP_SEGMENT_LENGTH,
  });

  useEffect(() => {
    const container = containerRef.current;
    const strap = strapRef.current;
    const card = cardRef.current;
    if (!container || !strap || !card) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = physicsRef.current;

    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }

    state.running = false;
    state.restFrames = 0;
    state.dragOffset = null;
    state.lastTime = performance.now();
    state.accumulator = 0;
    state.entranceElapsed = still ? ENTRANCE_MS : 0;
    state.anchorY = still ? 0 : START_ANCHOR_Y;

    // Gentle pre-taut pendulum arc (~13 deg) entering cleanly from above with zero snap or shake
    const startAngle = still ? 0 : 0.22;
    state.cardAngle = startAngle;
    state.prevCardAngle = startAngle;
    state.cardAngVel = 0;
    state.smoothTipVx = 0;
    state.prevSmoothTipVx = 0;

    const getSegLen = () =>
      window.innerWidth < 768 ? MOBILE_SEGMENT_LENGTH : DESKTOP_SEGMENT_LENGTH;
    state.segLen = getSegLen();

    let anchorX = container.clientWidth / 2;

    const points: Point[] = [];
    const prevPoints: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      const x = anchorX + Math.sin(startAngle) * i * state.segLen;
      const y = state.anchorY + Math.cos(startAngle) * i * state.segLen;
      points.push({ x, y, px: x, py: y });
      prevPoints.push({ x, y });
    }
    state.points = points;
    state.prevPoints = prevPoints;

    const draw = (alpha: number) => {
      const pts = state.points;
      const prevPts = state.prevPoints;
      if (pts.length <= SEGMENTS) return;

      const interpPts = pts.map((curr, idx) => {
        const prev = prevPts[idx] ?? curr;
        return {
          x: prev.x + (curr.x - prev.x) * alpha,
          y: prev.y + (curr.y - prev.y) * alpha,
        };
      });

      const tip = interpPts[SEGMENTS];
      const angle =
        state.prevCardAngle +
        normalizeAngle(state.cardAngle - state.prevCardAngle) * alpha;
      const halfCardW = (card.offsetWidth || 240) * 0.5;

      strap.setAttribute('d', buildSmoothPath(interpPts));
      card.style.transform = `translate3d(${(tip.x - halfCardW).toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotate(${angle.toFixed(4)}rad)`;
    };

    const stepPhysics = () => {
      const pts = state.points;
      const dragging = state.dragOffset !== null;

      for (let i = 0; i <= SEGMENTS; i++) {
        state.prevPoints[i].x = pts[i].x;
        state.prevPoints[i].y = pts[i].y;
      }
      state.prevCardAngle = state.cardAngle;

      // Smooth quartic ease-out drop from above the viewport (y = -440 -> 0)
      if (state.entranceElapsed < ENTRANCE_MS) {
        state.entranceElapsed = Math.min(ENTRANCE_MS, state.entranceElapsed + FIXED_STEP_MS);
        const t = state.entranceElapsed / ENTRANCE_MS;
        const ease = 1 - Math.pow(1 - t, 4);
        const nextAnchorY = START_ANCHOR_Y * (1 - ease);
        const dyAnchor = nextAnchorY - state.anchorY;
        state.anchorY = nextAnchorY;

        for (let i = 0; i <= SEGMENTS; i++) {
          pts[i].y += dyAnchor;
          pts[i].py += dyAnchor;
        }
      }

      let maxSpeed = 0;
      const damping = 0.986;

      for (let i = 1; i <= SEGMENTS; i++) {
        const q = pts[i];
        if (dragging && i === SEGMENTS) continue;
        let vx = (q.x - q.px) * damping;
        let vy = (q.y - q.py) * damping;
        const speed = Math.hypot(vx, vy);
        if (speed > 18) {
          vx *= 18 / speed;
          vy *= 18 / speed;
        }
        q.px = q.x;
        q.py = q.y;
        q.x += vx;
        q.y += vy + GRAVITY;
        maxSpeed = Math.max(maxSpeed, speed);
      }

      // Distance constraints (anchor point p[0] remains strictly pinned at (anchorX, anchorY))
      const segLen = state.segLen;
      for (let k = 0; k < 28; k++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= segLen || dist === 0) continue;

          const diff = (dist - segLen) / dist;
          const fa = i === 0 ? 0 : dragging && i + 1 === SEGMENTS ? 1 : 0.5;
          const fb = 1 - fa;

          a.x += dx * diff * fa;
          a.y += dy * diff * fa;
          if (!(dragging && i + 1 === SEGMENTS)) {
            b.x -= dx * diff * fb;
            b.y -= dy * diff * fb;
          }
        }
      }

      // Multi-node averaged rope angle + low-pass tip acceleration prevents chatter
      const tip = pts[SEGMENTS];
      const upper = pts[SEGMENTS - 2];
      const ropeAngle = Math.atan2(upper.x - tip.x, tip.y - upper.y);

      const rawTipVx = tip.x - tip.px;
      state.smoothTipVx += (rawTipVx - state.smoothTipVx) * 0.25;
      const smoothTipAx = state.smoothTipVx - state.prevSmoothTipVx;
      state.prevSmoothTipVx = state.smoothTipVx;

      const angleDiff = normalizeAngle(ropeAngle - state.cardAngle);
      const springAccel = angleDiff * 0.16 - smoothTipAx * 0.01;
      state.cardAngVel += springAccel;
      state.cardAngVel *= 0.91;
      state.cardAngle = normalizeAngle(state.cardAngle + state.cardAngVel);

      const isDropping = state.entranceElapsed < ENTRANCE_MS;
      const angularMotion = Math.abs(state.cardAngVel) + Math.abs(angleDiff);

      state.restFrames =
        !isDropping && maxSpeed < 0.03 && angularMotion < 0.015 && !dragging
          ? state.restFrames + 1
          : 0;
    };

    const loop = (now: number) => {
      const frameMs = Math.min(50, Math.max(0, now - state.lastTime));
      state.lastTime = now;
      state.accumulator += frameMs;

      let steps = 0;
      while (state.accumulator >= FIXED_STEP_MS && steps < 3) {
        stepPhysics();
        state.accumulator -= FIXED_STEP_MS;
        steps++;
      }

      const alpha = Math.min(1, state.accumulator / FIXED_STEP_MS);
      draw(alpha);

      if (state.restFrames < 60) {
        state.rafId = requestAnimationFrame(loop);
      } else {
        draw(1);
        state.running = false;
        state.rafId = null;
      }
    };

    const wake = () => {
      state.restFrames = 0;
      if (!state.running) {
        state.running = true;
        state.lastTime = performance.now();
        state.accumulator = 0;
        state.rafId = requestAnimationFrame(loop);
      }
    };

    const handleResize = () => {
      if (!containerRef.current) return;
      state.segLen = getSegLen();
      anchorX = containerRef.current.clientWidth / 2;
      state.points[0].x = anchorX;
      state.points[0].px = anchorX;
      state.points[0].y = state.anchorY;
      state.points[0].py = state.anchorY;
      state.prevPoints[0].x = anchorX;
      state.prevPoints[0].y = state.anchorY;

      if (still) {
        for (let i = 1; i <= SEGMENTS; i++) {
          state.points[i].x = anchorX;
          state.points[i].px = anchorX;
          state.points[i].y = i * state.segLen;
          state.points[i].py = i * state.segLen;
          state.prevPoints[i].x = anchorX;
          state.prevPoints[i].y = i * state.segLen;
        }
        draw(1);
      } else {
        wake();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const tip = state.points[SEGMENTS];
      state.dragOffset = {
        x: e.clientX - rect.left - tip.x,
        y: e.clientY - rect.top - tip.y,
      };
      setIsDragging(true);
      card.setPointerCapture(e.pointerId);
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!state.dragOffset) return;
      const rect = container.getBoundingClientRect();
      const tip = state.points[SEGMENTS];
      tip.px = tip.x;
      tip.py = tip.y;
      tip.x = e.clientX - rect.left - state.dragOffset.x;
      tip.y = e.clientY - rect.top - state.dragOffset.y;
    };

    const onPointerUp = () => {
      if (!state.dragOffset) return;
      const tip = state.points[SEGMENTS];
      const vx = Math.max(-20, Math.min(20, (tip.x - tip.px) * 0.5));
      const vy = Math.max(-20, Math.min(20, (tip.y - tip.py) * 0.5));
      tip.px = tip.x - vx;
      tip.py = tip.y - vy;
      state.dragOffset = null;
      setIsDragging(false);
      wake();
    };

    card.addEventListener('pointerdown', onPointerDown);
    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerup', onPointerUp);
    card.addEventListener('pointercancel', onPointerUp);

    if (still) {
      draw(1);
    } else {
      draw(1);
      wake();
    }

    return () => {
      resizeObserver.disconnect();
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
      }
      card.removeEventListener('pointerdown', onPointerDown);
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerup', onPointerUp);
      card.removeEventListener('pointercancel', onPointerUp);
    };
  }, [swingKey]);

  const cleanTitle = title.trim();
  const cleanName = name.trim() || 'SAMIR IMRAN SAGAR';
  const strapText = (cleanTitle ? `${cleanTitle} • ${cleanName} • ` : `${cleanName} • `)
    .toUpperCase()
    .repeat(6);

  return (
    <section
      ref={containerRef}
      id="top"
      aria-label="Interactive hanging ID card"
      className="relative h-[465px] md:h-[610px] w-full select-none"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Lanyard Strap SVG */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          id="strap"
          ref={strapRef}
          fill="none"
          stroke={accentColor}
          className="[stroke-width:19px] md:[stroke-width:24px]"
          strokeLinecap="butt"
        />
        <text
          dy="3.5"
          fill="#ffffff"
          className="font-body text-[8.5px] md:text-[10px] font-semibold tracking-[1.5px] md:tracking-[2px]"
        >
          <textPath href="#strap">{strapText}</textPath>
        </text>
      </svg>

      {/* Hanging ID Card */}
      <div
        ref={cardRef}
        id="card"
        role="img"
        aria-label={`Draggable ID card for ${cleanName}`}
        className={`absolute left-0 top-0 h-[276px] w-[186px] rounded-[15px] p-3 md:h-[356px] md:w-[240px] md:rounded-[18px] md:p-4 bg-[#f7f5f1] text-center text-[#12131a] shadow-[0_24px_60px_rgba(0,0,0,0.62)] transition-shadow duration-150 ${
          isDragging ? 'cursor-grabbing shadow-[0_32px_72px_rgba(0,0,0,0.75)]' : 'cursor-grab'
        }`}
        style={{
          transformOrigin: '50% 0%',
          touchAction: 'none',
          willChange: 'transform',
        }}
      >
        {/* Metallic lanyard clasp */}
        <div
          aria-hidden="true"
          className="absolute -top-[11px] h-[18px] w-[28px] md:-top-[14px] md:h-[22px] md:w-[34px] left-1/2 flex -translate-x-1/2 flex-col items-center justify-end rounded-[6px] border border-white/40 bg-gradient-to-b from-[#cfd6e3] to-[#8f99ad] pb-1 shadow-md"
        >
          <div className="h-[2.5px] w-[13px] md:h-[3px] md:w-[16px] rounded-full bg-[#4a5263]" />
        </div>

        {/* Die-cut slot on card */}
        <div
          aria-hidden="true"
          className="mx-auto mb-2 mt-0.5 h-[5px] w-[34px] md:mb-2.5 md:h-[7px] md:w-[42px] rounded-full bg-[#12131a]/15 shadow-inner"
        />

        {/* Card Photo */}
        <div className="relative mb-2 h-[156px] md:mb-2.5 md:h-[206px] w-full overflow-hidden rounded-[10px] bg-[#f2f3f5]">
          {idPhotoUrl ? (
            <img
              src={idPhotoUrl}
              alt={`${cleanName} ID portrait`}
              draggable={false}
              referrerPolicy="no-referrer"
              className="pointer-events-none h-full w-full object-contain"
            />
          ) : (
            <svg
              viewBox="0 0 240 260"
              className="pointer-events-none h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="idBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1b2644" />
                  <stop offset="100%" stopColor="#2f7bff" />
                </linearGradient>
                <linearGradient id="idCoat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#171b2b" />
                  <stop offset="100%" stopColor="#0c0e16" />
                </linearGradient>
              </defs>
              <rect width="240" height="260" fill="url(#idBg)" />
              <circle cx="185" cy="54" r="46" fill="#ffffff" fillOpacity="0.09" />
              <circle cx="48" cy="210" r="64" fill="#ffffff" fillOpacity="0.06" />
              <path
                d="M28 260 C32 204, 72 184, 120 184 C168 184, 208 204, 212 260 Z"
                fill="url(#idCoat)"
              />
              <path d="M98 184 L120 218 L142 184 Z" fill="#f7f5f1" />
              <rect x="103" y="152" width="34" height="38" rx="14" fill="#e7b89c" />
              <ellipse cx="120" cy="116" rx="42" ry="49" fill="#f0c7ad" />
              <path
                d="M76 112 C74 72, 100 54, 124 56 C152 58, 168 78, 164 112 C158 92, 146 82, 122 82 C98 82, 84 94, 76 112 Z"
                fill="#161925"
              />
              <rect x="89" y="108" width="25" height="14" rx="5" fill="#12131a" />
              <rect x="126" y="108" width="25" height="14" rx="5" fill="#12131a" />
              <line x1="114" y1="114" x2="126" y2="114" stroke="#12131a" strokeWidth="3" />
              <path
                d="M107 137 Q120 146 133 137"
                fill="none"
                stroke="#a86a52"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        {/* Name & optional Title */}
        <b className="font-display block text-[13px] md:text-[15px] font-semibold leading-snug text-[#12131a]">
          {cleanName}
        </b>
        {cleanTitle && (
          <span className="mt-0.5 block truncate text-xs font-semibold text-[#12131a]/65">
            {cleanTitle}
          </span>
        )}
      </div>
    </section>
  );
};
