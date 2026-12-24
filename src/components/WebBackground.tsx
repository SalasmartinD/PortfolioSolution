"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; ox: number; oy: number };
type Thread = [Node, Node, number];
type Hop = { from: Node; to: Node; sag: number; length: number };
type Web = ReturnType<typeof buildWeb>;
// Un "dato" que viaja por la red saltando de nodo en nodo.
type Packet = { web: Web; hops: Hop[]; total: number; born: number };

const RADIUS = 160;
const SPEED = 0.24; // píxeles por milisegundo
const TAIL = 120;
const PING = 500; // duración del destello al llegar
const MAX_PACKETS = 3;

const control = (web: Web, a: Node, b: Node, sag: number) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return { x: mx + (web.cx - mx) * sag, y: my + (web.cy - my) * sag };
};

// Posición del paquete después de recorrer cierta distancia.
function pointAt({ web, hops }: Packet, distance: number) {
  // En el último tramo no se resta: por redondeo, el total puede pasarse por una
  // fracción y el punto saltaría al inicio del tramo.
  let i = 0;
  while (i < hops.length - 1 && distance > hops[i].length) distance -= hops[i++].length;
  const hop = hops[i];
  const t = Math.min(Math.max(distance / hop.length, 0), 1);
  const c = control(web, hop.from, hop.to, hop.sag);
  const u = 1 - t;
  return {
    x: u * u * hop.from.x + 2 * u * t * c.x + t * t * hop.to.x,
    y: u * u * hop.from.y + 2 * u * t * c.y + t * t * hop.to.y,
  };
}

// Arranca en un nodo visible y camina sin volver a pasar por el mismo.
function newPacket(web: Web, born: number): Packet | null {
  const visible = (node: Node) =>
    node.ox > 0 && node.ox < window.innerWidth && node.oy > 0 && node.oy < window.innerHeight;
  // lejos del centro, donde los tramos son largos y el recorrido se aprecia
  const starts = web.nodes.filter((node) => visible(node) && Math.hypot(node.ox - web.cx, node.oy - web.cy) > 180);
  let from = starts[Math.floor(Math.random() * starts.length)];
  if (!from) return null;

  const seen = new Set([from]);
  const hops: Hop[] = [];
  const steps = 5 + Math.floor(Math.random() * 6);
  while (hops.length < steps) {
    const options: { to: Node; sag: number }[] = web.links
      .get(from)!
      .filter(({ to }) => !seen.has(to) && visible(to));
    const next = options[Math.floor(Math.random() * options.length)];
    if (!next) break;
    hops.push({ from, ...next, length: Math.hypot(next.to.ox - from.ox, next.to.oy - from.oy) });
    seen.add(next.to);
    from = next.to;
  }

  const total = hops.reduce((sum, hop) => sum + hop.length, 0);
  return total > 0 ? { web, hops, total, born } : null;
}

// Pseudoaleatorio con semilla: la telaraña es irregular pero siempre la misma.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function buildWeb(cx: number, cy: number, reach: number, spokes: number, seed: number) {
  const random = seeded(seed);
  const nodes: Node[] = [];
  const threads: Thread[] = [];
  const angles = Array.from(
    { length: spokes },
    (_, i) => ((i + (random() - 0.5) * 0.55) / spokes) * Math.PI * 2,
  );

  let previous: Node[] | null = null;
  for (let radius = 34; radius < reach; radius *= 1.2 + random() * 0.08) {
    const ring = angles.map((angle) => {
      const r = radius * (0.92 + random() * 0.16);
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      const node = { x, y, ox: x, oy: y };
      nodes.push(node);
      return node;
    });

    ring.forEach((node, i) => {
      // hilo del anillo (cuelga hacia el centro) y radio
      if (random() > 0.07) threads.push([node, ring[(i + 1) % spokes], 0.09]);
      if (previous) threads.push([previous[i], node, 0]);
    });
    previous = ring;
  }

  const links = new Map<Node, { to: Node; sag: number }[]>(nodes.map((node) => [node, []]));
  for (const [a, b, sag] of threads) {
    links.get(a)!.push({ to: b, sag });
    links.get(b)!.push({ to: a, sag });
  }

  return { nodes, threads, links, cx, cy };
}

export default function WebBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let webs: Web[] = [];
    let packets: Packet[] = [];
    let timer = 0;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = (now: number) => {
      frame = 0;
      let moving = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const web of webs) {
        for (const node of web.nodes) {
          let tx = node.ox;
          let ty = node.oy;
          if (pointer && !still.matches) {
            const dx = pointer.x - node.ox;
            const dy = pointer.y - node.oy;
            const distance = Math.hypot(dx, dy);
            if (distance < RADIUS) {
              const pull = (1 - distance / RADIUS) * 0.28;
              tx += dx * pull;
              ty += dy * pull;
            }
          }
          node.x += (tx - node.x) * 0.12;
          node.y += (ty - node.y) * 0.12;
          if (Math.abs(tx - node.x) + Math.abs(ty - node.y) > 0.1) moving = true;
        }

        for (const [a, b, sag] of web.threads) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const c = control(web, a, b, sag);
          const near = pointer ? Math.max(0, 1 - Math.hypot(pointer.x - mx, pointer.y - my) / RADIUS) : 0;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(c.x, c.y, b.x, b.y);
          ctx.strokeStyle =
            near > 0 ? `rgba(0, 198, 255, ${0.14 + near * 0.55})` : "rgba(255, 255, 255, 0.13)";
          ctx.stroke();
        }
      }

      packets = packets.filter((packet) => (now - packet.born) * SPEED < packet.total + PING * SPEED);
      for (const packet of packets) drawPacket(packet, now);

      if (moving || packets.length > 0) schedule();
    };

    const drawPacket = (packet: Packet, now: number) => {
      const travelled = Math.max(0, (now - packet.born) * SPEED);
      const head = Math.min(travelled, packet.total);

      ctx.save();
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      // estela: se apaga hacia atrás
      const pieces = 12;
      for (let i = 0; i < pieces; i++) {
        const start = head - TAIL + (i * TAIL) / pieces;
        const end = start + TAIL / pieces;
        if (end <= 0 || travelled - TAIL > packet.total) continue;
        const a = pointAt(packet, Math.max(start, 0));
        const b = pointAt(packet, end);
        ctx.strokeStyle = `rgba(0, 198, 255, ${(i + 1) / pieces})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const tip = pointAt(packet, head);
      ctx.shadowColor = "#00c6ff";
      ctx.shadowBlur = 20;
      if (travelled < packet.total) {
        ctx.fillStyle = "#e6faff";
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const progress = Math.min((travelled - packet.total) / (PING * SPEED), 1);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(0, 198, 255, ${1 - progress})`;
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 3 + progress * 16, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    };

    // Cada tanto sale un dato nuevo, salvo con la pestaña oculta o movimiento reducido.
    const send = () => {
      if (!document.hidden && !still.matches && packets.length < MAX_PACKETS) {
        // la telaraña grande se lleva la mayoría
        const web = webs[Math.random() < 0.8 ? 0 : 1];
        const packet = newPacket(web, performance.now());
        if (packet) {
          packets.push(packet);
          schedule();
        }
      }
      timer = window.setTimeout(send, 1200 + Math.random() * 2600);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const { innerWidth: width, innerHeight: height } = window;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.lineWidth = 1;
      const size = Math.max(width, height);
      webs = [
        buildWeb(width * 0.96, height * 0.06, size * 0.75, 17, 7),
        buildWeb(width * 0.02, height * 1.02, size * 0.28, 13, 23),
      ];
      packets = []; // los recorridos viejos apuntan a la telaraña anterior
      schedule();
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const leave = () => {
      pointer = null;
      schedule();
    };

    resize();
    timer = window.setTimeout(send, 800);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="web-background" />;
}
