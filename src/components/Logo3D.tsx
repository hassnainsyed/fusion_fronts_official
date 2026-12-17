import { useEffect, useRef } from 'react';
import { useScrub } from '@/motion/useScrub';
import { BLUE, RED } from './LogoMark';

type Pt = [number, number];

/** Turns a logo path (only M, L, H, V, C and Z) into points centred on the middle of the mark. */
const flatten = (d: string): Pt[] => {
  const pts: Pt[] = [];
  let x = 0, y = 0;
  for (const [, cmd, args] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === 'Z') break;
    if (cmd === 'C') {
      for (let i = 0; i < n.length; i += 6) {
        const [x1, y1, x2, y2, x3, y3] = n.slice(i, i + 6);
        for (let k = 1; k <= 12; k++) {
          const t = k / 12, u = 1 - t;
          pts.push([
            u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
            u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
          ]);
        }
        x = x3; y = y3;
      }
      continue;
    }
    if (cmd === 'H') x = n[0];
    else if (cmd === 'V') y = n[0];
    else [x, y] = n;
    pts.push([x, y]);
  }
  return pts.map(([px, py]) => [px - 168, py - 282]);
};

const SLABS = [
  { pts: flatten(RED), dir: 1, face: 'hsl(8 100% 61%)', side: 'hsl(6 78% 42%)' },
  { pts: flatten(BLUE), dir: -1, face: 'hsl(209 78% 46%)', side: 'hsl(211 80% 27%)' },
];
const DEPTH = 90;
const VIEW = 1500;
const rad = Math.PI / 180;

/** The FusionFronts mark in 3D: its two halves fly in, lock together, and part again with the scroll. */
const Logo3D = () => {
  const stage = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apart = useRef(0);
  const wake = useRef(() => {});

  // Wide screens: parts as the hero scrolls away. Small screens, where it sits below the
  // text: starts apart and is locked once fully in view.
  useScrub(
    stage,
    (p) => { apart.current = p; wake.current(); },
    (r, vh) => {
      if (window.innerWidth < 1024) return 1 - (vh - r.top) / r.height;
      const hero = stage.current!.closest('section')!.getBoundingClientRect();
      return -hero.top / hero.height;
    },
  );

  useEffect(() => {
    const canvas = canvasRef.current, box = stage.current, ctx = canvas?.getContext('2d');
    if (!canvas || !box || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, cx = 0, cy = 0, size = 0, raf = 0, last = 0, visible = false;
    // On small screens the scroll brings the halves together, so they do not fly in as well
    let intro = still || window.innerWidth < 1024 ? 1 : 0;
    let introFrom = 0;
    const aim = { x: 0, y: 0 }, at = { x: 0, y: 0 };

    const draw = () => {
      const s = apart.current;
      const k = (size * 0.9) / 564;
      const a = (10 - at.y * 22) * rad, b = (-32 + at.x * 46 + s * 60) * rad;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const away = 1 - (intro >= 1 ? 1 : 1 - 2 ** (-10 * intro));
      const project = (px: number, py: number, pz: number): Pt => {
        const x = px * cb + pz * sb, z = pz * cb - px * sb;
        const f = VIEW / (VIEW - (py * sa + z * ca));
        return [cx + x * f, cy + (py * ca - z * sa) * f];
      };
      ctx.clearRect(0, 0, w, h);
      const shapes = SLABS.map((slab) => {
        const dx = slab.dir * (s * 0.7 + away * 1.5) * 336 * k;
        const dy = -slab.dir * (s * 0.28 + away * 0.62) * 564 * k;
        return {
          slab,
          back: slab.pts.map(([x, y]) => project(x * k + dx, y * k + dy, 0)),
          front: slab.pts.map(([x, y]) => project(x * k + dx, y * k + dy, DEPTH)),
        };
      });
      for (const { slab, back, front } of shapes) {
        ctx.fillStyle = ctx.strokeStyle = slab.side;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        for (let i = 0; i < back.length; i++) {
          const j = (i + 1) % back.length;
          const q = [back[i], back[j], front[j], front[i]];
          // Same direction for every wall, so overlapping ones never cut holes in each other
          const turn = q.reduce((sum, p, n) => sum + p[0] * q[(n + 1) % 4][1] - q[(n + 1) % 4][0] * p[1], 0);
          if (turn < 0) q.reverse();
          ctx.moveTo(...q[0]); ctx.lineTo(...q[1]); ctx.lineTo(...q[2]); ctx.lineTo(...q[3]); ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();
      }
      for (const { slab, front } of shapes) {
        ctx.fillStyle = slab.face;
        ctx.beginPath();
        front.forEach((p) => ctx.lineTo(...p));
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = now - last;
      last = now;
      if (intro < 1) {
        introFrom ||= now;
        intro = Math.min(1, (now - introFrom) / 1500);
      }
      const ease = 1 - Math.exp(-dt / 140);
      at.x += (aim.x - at.x) * ease;
      at.y += (aim.y - at.y) * ease;
      draw();
      if (intro < 1 || Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) > 0.001) start();
    };
    const start = () => {
      if (raf || !visible || !w) return;
      if (performance.now() - last > 500) last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    wake.current = start;

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight; size = box.clientHeight;
      cx = box.clientWidth / 2 - canvas.offsetLeft; cy = size / 2 - canvas.offsetTop;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
      start();
    });
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(canvas);

    const hero = box.closest('section');
    const tilt = (e: PointerEvent) => {
      if (still || e.pointerType !== 'mouse') return;
      aim.x = e.clientX / window.innerWidth - 0.5;
      aim.y = e.clientY / window.innerHeight - 0.5;
      start();
    };
    hero?.addEventListener('pointermove', tilt);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      hero?.removeEventListener('pointermove', tilt);
    };
  }, []);

  return (
    <div ref={stage} className="ff-stage" aria-hidden>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default Logo3D;
