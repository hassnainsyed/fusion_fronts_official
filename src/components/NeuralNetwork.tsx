import { useEffect, useRef } from 'react';

type Node = { x: number; y: number; vx: number; vy: number };
type Pulse = { from: number; to: number; t: number };

const LINK = 150;

/** Live neural-network backdrop: drifting nodes, links and signals travelling between them. */
const NeuralNetwork = () => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, last = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx = Math.abs(n.vx) * (n.x < 0 ? 1 : -1);
        if (n.y < 0 || n.y > h) n.vy = Math.abs(n.vy) * (n.y < 0 ? 1 : -1);
      }

      const links: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d > LINK) continue;
          links.push([i, j]);
          ctx.strokeStyle = `hsl(217 91% 60% / ${0.28 * (1 - d / LINK)})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = 'hsl(217 91% 70% / 0.6)';
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (links.length && pulses.length < 7 && Math.random() < dt * 4) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        pulses.push(Math.random() < 0.5 ? { from: a, to: b, t: 0 } : { from: b, to: a, t: 0 });
      }
      pulses = pulses.filter((p) => (p.t += dt * 0.9) < 1);
      for (const p of pulses) {
        const a = nodes[p.from], b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        const fade = Math.sin(p.t * Math.PI);
        ctx.fillStyle = `hsl(158 64% 52% / ${0.2 * fade})`;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `hsl(158 64% 62% / ${fade})`;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    };

    const loop = (now: number) => {
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const start = () => {
      if (raf || still) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const nw = canvas.clientWidth, nh = canvas.clientHeight;
      if (!nw || (nw === w && nh === h)) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nw !== w) {
        const count = Math.min(70, Math.max(24, Math.round((nw * nh) / 17000)));
        pulses = [];
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * nw,
          y: Math.random() * nh,
          vx: (Math.random() - 0.5) * 22,
          vy: (Math.random() - 0.5) * 22,
        }));
      }
      w = nw; h = nh;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // Only animate while the hero is on screen
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    // Let the page finish loading before the animation starts
    const wait = window.setTimeout(() => io.observe(canvas), 600);
    return () => { window.clearTimeout(wait); stop(); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
      style={{
        // keep the middle calm so the headline stays easy to read
        WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgb(0 0 0 / 0.25) 30%, black 100%)',
        maskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, rgb(0 0 0 / 0.25) 30%, black 100%)',
      }}
    />
  );
};

export default NeuralNetwork;
