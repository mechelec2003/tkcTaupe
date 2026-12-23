'use client';

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { PRODUCTS, Product } from '../../data/inventory';

const CARD_H = 0.42; // front card height, ratio of stage
const CARD_MAX_W = 0.38; // max width ratio
const CARD_RATIO = 1.35; // width / height
const STEP = 42; // degrees between cards on the drum
const DRUM = 2.3; // drum radius in card heights
const LENS = 2.6; // perspective distance
const RING_R = 1.18; // ring radius
const BOW = 1.85; // lateral perspective bow radius
const CULL = 1.7; // angle culling threshold

const WHEEL_UNITS = 850;
const DRAG_UNITS = 400;
const SETTLE = 150;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (deg: number) => (deg * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(ringDeg: number, drumDeg: number, ringR: number, drumR: number, bow: number, m: number) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export const Gateau3DWheel: React.FC<{ className?: string }> = ({ className = '' }) => {
  // Use the top 8 signature desserts from TKC
  const items: Product[] = useMemo(() => {
    return PRODUCTS.slice(0, 8);
  }, []);

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const stageRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const turn = useRef(0);
  const target = useRef(0);
  const drag = useRef<number | null>(null);
  const settling = useRef<number>(0);

  const [active, setActive] = useState(0);
  const [stage, setStage] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [mode, setMode] = useState<'ring' | 'drum'>('drum');

  // Track window resizing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = useMemo(() => {
    const { w, h } = stage;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W) || 280;
    const cardH = cardW / CARD_RATIO || 207;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.85) / (cardW || 1), 0.2, 1)
      : 1;

    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
    };
  }, [stage, count]);

  const to = useCallback(
    (next: number) => {
      target.current = clamp(next, 0, last + 1);
    },
    [last]
  );

  // Single rAF loop bypassing React state for native 120 FPS
  useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) {
        turn.current = target.current;
      } else {
        turn.current += gap * EASE;
      }

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(d * (360 / count), drumDeg, ringR, drumR, bow, m);
          card.style.opacity = m > 0.4 && Math.abs(d) > CULL ? '0' : '1';
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }

        const face = card?.firstElementChild as HTMLElement | null;
        if (face) {
          face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
        }
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);

      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last]);

  // Wheel listener
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const next = target.current + e.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) e.preventDefault();
      to(next);

      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(() => {
        to(Math.round(target.current));
      }, SETTLE);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last]);

  const activeProduct = items[active] || items[0];

  return (
    <div className={`relative w-full rounded-xl overflow-hidden border border-[#C8B9AA]/40 bg-[#D1C7B8] shadow-sm flex flex-col ${className}`}>
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b border-[#444444]/10 bg-[#D1C7B8]/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 z-20">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C1BFB3] animate-pulse" />
            <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#444444]">
              2. 3D Haute Gâteau Projective Drum
            </h3>
          </div>
          <p className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#5C5245] italic mt-0.5">
            Single rAF projective matrix transform: morphs from orbital 2D ring into vertical 3D cylindrical drum with cosine arc bowing.
          </p>
        </div>

        {/* Quick Mode Jump Buttons */}
        <div className="flex items-center gap-2 text-xs font-['Plus_Jakarta_Sans',sans-serif]">
          <button
            onClick={() => {
              setMode('ring');
              to(0);
            }}
            className={`px-3 py-1.5 rounded-sm border transition-colors font-semibold cursor-pointer ${
              target.current === 0
                ? 'bg-[#211C17] text-white border-[#444444]'
                : 'bg-[#D1C7B8] text-[#444444] border-[#C8B9AA]/40 hover:bg-[#C8B9AA]/20'
            }`}
          >
            Orbital Ring (0)
          </button>
          <button
            onClick={() => {
              setMode('drum');
              to(1);
            }}
            className={`px-3 py-1.5 rounded-sm border transition-colors font-semibold cursor-pointer ${
              target.current >= 1
                ? 'bg-[#211C17] text-white border-[#444444]'
                : 'bg-[#D1C7B8] text-[#444444] border-[#C8B9AA]/40 hover:bg-[#C8B9AA]/20'
            }`}
          >
            3D Drum (1-{count})
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        className="relative w-full h-[540px] sm:h-[620px] bg-gradient-to-b from-[#D1C7B8] to-[#C9BFAE] overflow-hidden select-none cursor-grab active:cursor-grabbing outline-none"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(e) => {
          drag.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          to(target.current + (drag.current - e.clientY) / DRAG_UNITS);
          drag.current = e.clientY;
        }}
        onPointerUp={() => {
          drag.current = null;
          if (target.current > 1) to(Math.round(target.current));
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') to(Math.round(target.current) + 1);
          else if (e.key === 'ArrowUp') to(Math.round(target.current) - 1);
        }}
      >
        {/* Center Ring Label (Visible only at ring state) */}
        <div
          ref={labelRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none transition-opacity duration-300 z-10"
        >
          <span className="text-xs uppercase tracking-[0.24em] font-['Cormorant_Garamond',serif] font-bold text-[#C8B9AA]">
            Atelier Collection
          </span>
          <h4 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl uppercase tracking-[0.16em] text-[#444444] font-semibold mt-1">
            HAUTE PÂTISSERIE
          </h4>
          <span className="text-xs font-['EB_Garamond',serif] italic text-[#5C5245] block mt-1">
            Scroll or drag down to blow the wheel open into 3D drum
          </span>
        </div>

        {/* Dynamic Drum Card Title Panel (Appears on Drum State) */}
        <div
          ref={titleRef}
          className="absolute bottom-6 left-6 pointer-events-none transition-opacity duration-300 z-20 bg-[#D1C7B8]/90 backdrop-blur-xs p-4 rounded-xs border border-[#C8B9AA]/40 shadow-md max-w-xs"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="veg-mark" />
            <span className="text-[10px] font-bold tracking-widest uppercase font-['Cormorant_Garamond',serif] text-[#C8B9AA]">
              Item {active + 1} of {count}
            </span>
          </div>
          <h4 className="font-['Cormorant_Garamond',serif] text-lg font-bold text-[#444444] leading-tight line-clamp-1">
            {activeProduct.name}
          </h4>
          <div className="flex items-center justify-between text-xs font-['Plus_Jakarta_Sans',sans-serif] mt-2">
            <span className="font-bold text-[#444444]">₹{activeProduct.price}</span>
            <span className="text-[#5C5245] italic font-['EB_Garamond',serif]">
              {activeProduct.weight || 'Single Serve'}
            </span>
          </div>
        </div>

        {/* 3D Wheel Container */}
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d] transition-transform duration-75"
        >
          {items.map((prod, i) => {
            return (
              <div
                key={prod.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute top-0 left-0 [transform-style:preserve-3d] will-change-transform"
                style={{
                  width: metrics.cardW,
                  height: metrics.cardH,
                  marginLeft: -metrics.cardW / 2,
                  marginTop: -metrics.cardH / 2,
                }}
              >
                {/* Scalable Card Face */}
                <div className="w-full h-full bg-[#D1C7B8] rounded-xl border border-[#444444]/15 shadow-xl overflow-hidden p-3.5 flex flex-col justify-between transition-transform duration-300">
                  <div className="relative aspect-video w-full rounded-xs overflow-hidden bg-[#D1C7B8]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover"
                    />
                    {prod.isBestseller && (
                      <span className="absolute top-2 left-2 bg-[#C1BFB3] text-[#444444] text-[9px] font-['Cormorant_Garamond',serif] font-bold tracking-widest uppercase px-2 py-0.5">
                        Bestseller
                      </span>
                    )}
                  </div>
                  <div className="pt-2">
                    <span className="text-[10px] tracking-widest uppercase font-['Cormorant_Garamond',serif] text-[#5C5245] font-bold block">
                      {prod.category}
                    </span>
                    <h5 className="font-['Cormorant_Garamond',serif] text-sm sm:text-base font-bold text-[#444444] leading-snug line-clamp-1">
                      {prod.name}
                    </h5>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
