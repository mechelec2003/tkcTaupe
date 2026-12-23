'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  homeX: number;
  homeY: number;
  pinned: boolean;
  u: number;
  v: number;
}

interface Spring {
  p1: number;
  p2: number;
  restLength: number;
}

export interface SilkRibbonCanvasProps {
  className?: string;
  initialWind?: number;
  initialSpeed?: number;
}

export const SilkRibbonCanvas: React.FC<SilkRibbonCanvasProps> = ({
  className = '',
  initialWind = 1,
  initialSpeed = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Simulation controls state
  const [windStrength, setWindStrength] = useState(initialWind);
  const [animSpeed, setAnimSpeed] = useState(initialSpeed);
  const [wireframe, setWireframe] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse interaction state in ref to avoid re-rendering
  const mouseRef = useRef<{ x: number; y: number; prevX: number; prevY: number; isDown: boolean }>({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    isDown: false,
  });

  const particlesRef = useRef<Particle[]>([]);
  const springsRef = useRef<Spring[]>([]);
  const gridDimsRef = useRef<{ cols: number; rows: number }>({ cols: 24, rows: 16 });
  const animFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  // Rebuild the cloth particle & constraint grid
  const initCloth = useCallback((width: number, height: number) => {
    const cols = 26;
    const rows = 18;
    gridDimsRef.current = { cols, rows };

    const clothWidth = Math.min(width * 0.75, 680);
    const clothHeight = Math.min(height * 0.65, 380);
    const startX = (width - clothWidth) / 2;
    const startY = height * 0.12;

    const spacingX = clothWidth / (cols - 1);
    const spacingY = clothHeight / (rows - 1);

    const particles: Particle[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * spacingX;
        const y = startY + r * spacingY;
        // Pin the entire top row or top edge anchor points
        const pinned = r === 0;

        particles.push({
          x,
          y,
          prevX: x,
          prevY: y,
          homeX: x,
          homeY: y,
          pinned,
          u: c / (cols - 1),
          v: r / (rows - 1),
        });
      }
    }

    const springs: Spring[] = [];

    // Structural constraints (horizontal and vertical)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;

        // Horizontal link
        if (c < cols - 1) {
          springs.push({
            p1: idx,
            p2: idx + 1,
            restLength: spacingX,
          });
        }

        // Vertical link
        if (r < rows - 1) {
          springs.push({
            p1: idx,
            p2: idx + cols,
            restLength: spacingY,
          });
        }

        // Shear diagonals for realistic fabric resistance
        if (c < cols - 1 && r < rows - 1) {
          springs.push({
            p1: idx,
            p2: idx + cols + 1,
            restLength: Math.hypot(spacingX, spacingY),
          });
          springs.push({
            p1: idx + 1,
            p2: idx + cols,
            restLength: Math.hypot(spacingX, spacingY),
          });
        }
      }
    }

    particlesRef.current = particles;
    springsRef.current = springs;
  }, []);

  // Main Verlet integration & rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      initCloth(width, height);
    };

    window.addEventListener('resize', handleResize);
    initCloth(width, height);

    const DAMPING = 0.982;
    const GRAVITY = 0.28;
    const ITERATIONS = 4;
    const dt = 1;

    const render = () => {
      timeRef.current += 0.025 * animSpeed;
      const t = timeRef.current;

      const particles = particlesRef.current;
      const springs = springsRef.current;
      const { cols, rows } = gridDimsRef.current;
      const mouse = mouseRef.current;

      // Calculate mouse velocity for interactive displacement
      const mouseVx = mouse.x - mouse.prevX;
      const mouseVy = mouse.y - mouse.prevY;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;

      // 1. Procedural top-edge ripples & sway
      for (let c = 0; c < cols; c++) {
        const p = particles[c];
        if (p.pinned) {
          const wave = Math.sin(t * 1.5 + c * 0.45) * 8 * windStrength;
          p.x = p.homeX + wave * 0.3;
          p.y = p.homeY + Math.cos(t * 1.2 + c * 0.3) * 3;
        }
      }

      // 2. Verlet update on free particles
      for (let i = cols; i < particles.length; i++) {
        const p = particles[i];
        if (p.pinned) continue;

        // Realistic wind gusts traveling down the fabric
        const travel = t * 2.2 - p.v * 4.5;
        const gust = 0.5 + 0.5 * Math.sin(t * 0.8) + 0.25 * Math.sin(t * 2.1);
        const windX = (Math.sin(travel + p.u * 3) * 1.2 + 0.8) * windStrength * 1.6 * gust * p.v;
        const windY = (Math.cos(travel * 1.2) * 0.4) * windStrength * gust;

        // Mouse cursor interaction (radial repulsion & drag)
        let mouseFx = 0;
        let mouseFy = 0;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const radius = 90;

        if (dist < radius && dist > 0.001) {
          const force = (1 - dist / radius) * 12;
          mouseFx = (dx / dist) * force + mouseVx * 0.35;
          mouseFy = (dy / dist) * force + mouseVy * 0.35;
        }

        const totalFx = windX + mouseFx;
        const totalFy = GRAVITY + windY + mouseFy;

        const vx = (p.x - p.prevX) * DAMPING;
        const vy = (p.y - p.prevY) * DAMPING;

        p.prevX = p.x;
        p.prevY = p.y;
        p.x += vx + totalFx * dt;
        p.y += vy + totalFy * dt;
      }

      // 3. Relaxation constraint solver
      for (let iter = 0; iter < ITERATIONS; iter++) {
        for (let k = 0; k < springs.length; k++) {
          const s = springs[k];
          const p1 = particles[s.p1];
          const p2 = particles[s.p2];

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - s.restLength) / dist;

          const w1 = p1.pinned ? 0 : p2.pinned ? 1 : 0.5;
          const w2 = p2.pinned ? 0 : p1.pinned ? 1 : 0.5;

          if (!p1.pinned) {
            p1.x += dx * diff * w1;
            p1.y += dy * diff * w1;
          }
          if (!p2.pinned) {
            p2.x -= dx * diff * w2;
            p2.y -= dy * diff * w2;
          }
        }
      }

      // 4. Drawing the silk fabric
      ctx.clearRect(0, 0, width, height);

      // Background ambient lighting drop shadow under fabric
      ctx.save();
      ctx.shadowColor = 'rgba(33, 28, 23, 0.12)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 16;

      if (wireframe) {
        // Wireframe debug view
        ctx.strokeStyle = '#C8B9AA';
        ctx.lineWidth = 1;
        for (let k = 0; k < springs.length; k++) {
          const s = springs[k];
          ctx.beginPath();
          ctx.moveTo(particles[s.p1].x, particles[s.p1].y);
          ctx.lineTo(particles[s.p2].x, particles[s.p2].y);
          ctx.stroke();
        }
      } else {
        // Shaded silk mesh rendering
        for (let r = 0; r < rows - 1; r++) {
          for (let c = 0; c < cols - 1; c++) {
            const pTL = particles[r * cols + c];
            const pTR = particles[r * cols + c + 1];
            const pBR = particles[(r + 1) * cols + c + 1];
            const pBL = particles[(r + 1) * cols + c];

            // Calculate simulated light angle from face normal
            const dX = pTR.x - pTL.x;
            const dY = pBL.y - pTL.y;
            const fold = Math.sin((pTL.x - pTL.homeX) * 0.15) * 0.2;

            // Palette gradient: Hazelnut #C8B9AA -> Sand #C1BFB3 -> Ecru #D1C7B8
            const vRatio = r / (rows - 1);
            const light = Math.max(0.7, Math.min(1.15, 1 + fold));

            const red = Math.round((207 - vRatio * 13) * light);
            const green = Math.round((176 + vRatio * 2) * light);
            const blue = Math.round((149 - vRatio * 21) * light);

            ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;

            ctx.beginPath();
            ctx.moveTo(pTL.x, pTL.y);
            ctx.lineTo(pTR.x, pTR.y);
            ctx.lineTo(pBR.x, pBR.y);
            ctx.lineTo(pBL.x, pBL.y);
            ctx.closePath();
            ctx.fill();

            // Subtle gold silk borders for haute craftsmanship
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Top hanging rail (French Atelier Brass Bar)
        const first = particles[0];
        const last = particles[cols - 1];
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = '#211C17';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(first.x - 20, first.y - 2);
        ctx.lineTo(last.x + 20, last.y - 2);
        ctx.stroke();

        // Brass endcaps
        ctx.fillStyle = '#C1BFB3';
        ctx.beginPath();
        ctx.arc(first.x - 20, first.y - 2, 6, 0, Math.PI * 2);
        ctx.arc(last.x + 20, last.y - 2, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [animSpeed, windStrength, wireframe, initCloth]);

  // Mouse event listeners
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
  };

  const handleReset = () => {
    if (!canvasRef.current) return;
    initCloth(canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-xl overflow-hidden border border-[#C8B9AA]/40 bg-[#D1C7B8] shadow-sm flex flex-col ${className}`}
    >
      {/* Top Header / Meta Bar */}
      <div className="p-4 sm:p-5 border-b border-[#444444]/10 bg-[#D1C7B8]/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C8B9AA] animate-pulse" />
            <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#444444]">
              1. Kinetic Silk Ribbon Engine
            </h3>
          </div>
          <p className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#5C5245] italic mt-0.5">
            Real-time Verlet spring-mass physics (26×18 particle matrix) with traveling wind gusts & cursor wind disturbance.
          </p>
        </div>

        {/* Live Controls */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-['Plus_Jakarta_Sans',sans-serif]">
          {/* Wind strength slider */}
          <div className="flex items-center gap-2 bg-[#D1C7B8] px-3 py-1.5 rounded-sm border border-[#C8B9AA]/30">
            <span className="text-[#5C5245] font-medium">Wind:</span>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.1"
              value={windStrength}
              onChange={(e) => setWindStrength(parseFloat(e.target.value))}
              className="w-18 accent-[#C8B9AA] cursor-pointer"
            />
            <span className="font-bold text-[#444444] w-6">{windStrength.toFixed(1)}x</span>
          </div>

          {/* Speed slider */}
          <div className="flex items-center gap-2 bg-[#D1C7B8] px-3 py-1.5 rounded-sm border border-[#C8B9AA]/30">
            <span className="text-[#5C5245] font-medium">Speed:</span>
            <input
              type="range"
              min="0.3"
              max="2.0"
              step="0.1"
              value={animSpeed}
              onChange={(e) => setAnimSpeed(parseFloat(e.target.value))}
              className="w-18 accent-[#C8B9AA] cursor-pointer"
            />
            <span className="font-bold text-[#444444] w-6">{animSpeed.toFixed(1)}x</span>
          </div>

          {/* Wireframe toggle */}
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-3 py-1.5 rounded-sm border transition-colors cursor-pointer font-semibold ${
              wireframe
                ? 'bg-[#211C17] text-white border-[#444444]'
                : 'bg-[#D1C7B8] text-[#444444] border-[#C8B9AA]/40 hover:bg-[#C8B9AA]/20'
            }`}
          >
            {wireframe ? 'Shaded View' : 'Wireframe'}
          </button>

          {/* Reset button */}
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-sm border border-[#C8B9AA]/40 bg-[#D1C7B8] hover:bg-[#C8B9AA]/20 text-[#444444] transition-colors cursor-pointer font-semibold"
          >
            Reset Mesh
          </button>
        </div>
      </div>

      {/* Canvas Interactive Simulation Stage */}
      <div className="relative w-full h-[420px] sm:h-[480px] bg-gradient-to-b from-[#D1C7B8] via-[#F2EDE2] to-[#EBE4D5] cursor-crosshair overflow-hidden">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="w-full h-full block"
        />

        {/* Hover Hint Overlay */}
        <div
          className={`absolute bottom-4 left-4 pointer-events-none transition-opacity duration-300 bg-[#D1C7B8]/90 backdrop-blur-xs px-3 py-1.5 rounded-xs border border-[#444444]/10 text-xs font-['EB_Garamond',serif] italic text-[#5C5245] ${
            isHovered ? 'opacity-40' : 'opacity-100'
          }`}
        >
          Hover or drag across the silk ribbon to create physical wind turbulence and ripples.
        </div>
      </div>
    </div>
  );
};
