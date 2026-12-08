import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CursorVariant = 'default' | 'pointer' | 'project';

interface TrailPoint {
  x: number;
  y: number;
  createdAt: number;
}

interface CloudPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface SplashRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const CLOUD_COLORS = [
  'rgba(59, 130, 246,', // #3B82F6
  'rgba(239, 80, 91,',  // #EF505B
  'rgba(96, 165, 250,', // #60A5FA
];

const TRAIL_LIFETIME_MS = 280;

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const cloudsRef = useRef<CloudPuff[]>([]);
  const ripplesRef = useRef<SplashRipple[]>([]);
  const animFrameRef = useRef<number | null>(null);

  const visibleRef = useRef(false);
  const variantRef = useRef<CursorVariant>('default');
  const lastCloudRef = useRef(0);
  const prevPosRef = useRef<{ x: number; y: number } | null>(null);
  const currentAngleRef = useRef(-35); // Default sleek diagonal tilt

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const rawRotate = useMotionValue(-35);
  const smoothRotate = useSpring(rawRotate, { stiffness: 320, damping: 24, mass: 0.4 });

  // Detect fine pointer + reduced motion
  useEffect(() => {
    document.body.classList.remove('custom-cursor-active');
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    setEnabled(isFinePointer && !reducedMotion);
  }, [reducedMotion]);

  // Attach canvas & pointer listeners only after enabled=true so canvasRef is mounted
  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      // Cap DPR to 1.5 for crispness without taxing software/no-GPU rasterizers
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const render = (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        animFrameRef.current = null;
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // 1. Cloud splash puffs
      const nextClouds: CloudPuff[] = [];
      for (const c of cloudsRef.current) {
        c.x += c.vx;
        c.y += c.vy;
        c.radius += (c.maxRadius - c.radius) * 0.09;
        c.alpha -= 0.022;
        if (c.alpha > 0.01) {
          const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.radius);
          grad.addColorStop(0, `${c.color} ${c.alpha})`);
          grad.addColorStop(1, `${c.color} 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
          ctx.fill();
          nextClouds.push(c);
        }
      }
      cloudsRef.current = nextClouds;

      // 2. Smooth time-based laser trail
      const activeTrail = trailRef.current.filter((pt) => now - pt.createdAt < TRAIL_LIFETIME_MS);
      trailRef.current = activeTrail;

      if (activeTrail.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < activeTrail.length; i++) {
          const prev = activeTrail[i - 1];
          const curr = activeTrail[i];
          const age = now - curr.createdAt;
          const life = Math.max(0, 1 - age / TRAIL_LIFETIME_MS);
          const progress = i / activeTrail.length;
          const color =
            variantRef.current === 'pointer' || i % 3 === 0 ? '#EF505B' : '#3B82F6';
          const coreWidth = 1 + progress * 2.2 * life;

          // Soft outer glow pass (avoids CPU-heavy shadowBlur on no-GPU devices)
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = color;
          ctx.globalAlpha = life * 0.22;
          ctx.lineWidth = coreWidth * 2.8;
          ctx.stroke();

          // Crisp inner laser core
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = color;
          ctx.globalAlpha = life * 0.9;
          ctx.lineWidth = coreWidth;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Click splash ripples
      const nextRipples: SplashRipple[] = [];
      for (const r of ripplesRef.current) {
        r.radius += (r.maxRadius - r.radius) * 0.16;
        r.alpha -= 0.035;
        if (r.alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = r.color;
          ctx.globalAlpha = r.alpha;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          nextRipples.push(r);
        }
      }
      ripplesRef.current = nextRipples;
      ctx.globalAlpha = 1;

      if (activeTrail.length > 0 || nextClouds.length > 0 || nextRipples.length > 0) {
        animFrameRef.current = window.requestAnimationFrame(render);
      } else {
        animFrameRef.current = null;
      }
    };

    const ensureLoop = () => {
      if (animFrameRef.current === null) {
        animFrameRef.current = window.requestAnimationFrame(render);
      }
    };

    const resolveVariant = (target: HTMLElement | null): CursorVariant => {
      if (!target) return 'default';
      if (target.closest('[data-cursor="project"]')) return 'project';
      if (target.closest('a, button, [role="button"], input, textarea, select')) return 'pointer';
      return 'default';
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseX.set(x);
      mouseY.set(y);

      // Compute 360-degree shortest-path rotation in movement direction
      if (prevPosRef.current) {
        const dx = x - prevPosRef.current.x;
        const dy = y - prevPosRef.current.y;
        if (Math.hypot(dx, dy) > 2.5) {
          // Arrow points UP at 0deg, so add 90deg to atan2(dy, dx)
          const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
          const delta = ((targetAngle - currentAngleRef.current + 540) % 360) - 180;
          currentAngleRef.current += delta;
          rawRotate.set(currentAngleRef.current);
          prevPosRef.current = { x, y };
        }
      } else {
        prevPosRef.current = { x, y };
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
        document.body.classList.add('custom-cursor-active');
      }

      const nextVariant = resolveVariant(e.target as HTMLElement | null);
      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }

      // Emit laser trail & cloud puffs from the exact center (x, y) of the rotatable pointer
      const now = performance.now();
      trailRef.current.push({ x, y, createdAt: now });
      if (trailRef.current.length > 28) {
        trailRef.current.shift();
      }

      if (now - lastCloudRef.current > 20) {
        lastCloudRef.current = now;
        cloudsRef.current.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
          radius: 4,
          maxRadius: 16 + Math.random() * 14,
          alpha: 0.4,
          color: CLOUD_COLORS[Math.floor(Math.random() * CLOUD_COLORS.length)],
        });
        if (cloudsRef.current.length > 28) {
          cloudsRef.current.shift();
        }
      }

      ensureLoop();
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      const x = e.clientX;
      const y = e.clientY;
      const isInteractive = variantRef.current !== 'default';

      ripplesRef.current.push({
        x,
        y,
        radius: 6,
        maxRadius: 48,
        alpha: 0.85,
        color: isInteractive ? '#EF505B' : '#3B82F6',
      });

      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        const speed = 1.4 + Math.random() * 1.8;
        cloudsRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 6,
          maxRadius: 24 + Math.random() * 12,
          alpha: 0.5,
          color: CLOUD_COLORS[i % CLOUD_COLORS.length],
        });
      }
      ensureLoop();
    };

    const handleMouseUp = () => setIsPressed(false);
    const handleHide = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIsPressed(false);
      prevPosRef.current = null;
      document.body.classList.remove('custom-cursor-active');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('blur', handleHide);
    document.addEventListener('mouseleave', handleHide);

    return () => {
      if (animFrameRef.current !== null) window.cancelAnimationFrame(animFrameRef.current);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleHide);
      document.removeEventListener('mouseleave', handleHide);
    };
  }, [enabled, mouseX, mouseY, rawRotate]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full"
        aria-hidden="true"
      />

      {isVisible && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            rotate: smoothRotate,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: isPressed ? 0.8 : variant === 'pointer' ? 1.18 : 1,
          }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none fixed top-0 left-0 z-[9999] origin-center"
          aria-hidden="true"
        >
          {/* Symmetric upward-pointing dart centered at (12, 12) for smooth 360° rotation */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-[0_2px_8px_rgba(59,130,246,0.55)]"
          >
            <path
              d="M12 2L20 20L12 16L4 20L12 2Z"
              fill="#F3F5F8"
              stroke={variant === 'pointer' ? '#EF505B' : '#3B82F6'}
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </>
  );
}
