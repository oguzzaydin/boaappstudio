"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import type { LegalLocale } from "@/data/rollbye-legal";

type Point = [x: number, y: number];
type Props = { locale: LegalLocale; step: number; setStep: (step: number) => void };

const W = 280;
const H = 340;
/** The game's fairground colours: mint street and walls, red neon and awnings, cream and lime buttons. */
const INK = "#12332f";
const MINT = "#a8ecd3";
const RED = "#ff4733";
const LIME = "#c9e83a";
const CREAM = "#fff3dc";
/** Middle of each ghost. */
const GHOSTS: Point[] = [[78, 128], [132, 102], [196, 130], [108, 190], [176, 202]];
const RING: Point[] = Array.from({ length: 41 }, (_, i) => [138 + Math.cos(i / 6.4) * 112, 152 + Math.sin(i / 6.4) * 108]);
const STAR: Point[] = Array.from({ length: 11 }, (_, i) => {
  const radius = i % 2 ? 42 : 100;
  return [Math.round(140 + Math.sin((i * Math.PI) / 5) * radius), Math.round(178 - Math.cos((i * Math.PI) / 5) * radius)];
});

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function inside(polygon: Point[], [x, y]: Point) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function Neon({ lines, color, className }: { lines: Point[][]; color: string; className?: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {([[24, color, 0.18], [13, color, 0.45], [7, color, 1], [2.5, "#fff", 1]] as const).map(([width, stroke, opacity]) => (
        <g key={width} stroke={stroke} strokeWidth={width} opacity={opacity}>
          {lines.map((line, index) => <polyline key={index} points={line.map((point) => point.join()).join(" ")} />)}
        </g>
      ))}
    </g>
  );
}

function Art({ name, x, y, size, className, delay }: { name: string; x: number; y: number; size: number; className?: string; delay?: number }) {
  return <image href={`/shops/glowcrew/${name}.svg`} x={x - size / 2} y={y - size / 2} width={size} height={size} className={className} style={delay ? { animationDelay: `${delay}s` } : undefined} />;
}

function Street() {
  return (
    <g>
      <rect width={W} height={H} fill="#57b59c" />
      <rect width={W} height="46" fill={CREAM} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${i * 40} 0h40v24a20 14 0 0 1-40 0z`} fill={i % 2 ? CREAM : "#e5392f"} stroke={INK} strokeWidth="2" />)}
      <rect y="46" width={W} height="7" fill={INK} />
      {[70, 140, 210, 280].map((y) => <rect key={y} x={W / 2 - 3} y={y} width="6" height="34" fill={CREAM} opacity="0.6" />)}
    </g>
  );
}

/** Playable sketch of Glowcrew: trap the ghosts in a loop, draw a sign, and let it fight alone. */
export default function GlowcrewDemo({ locale, step, setStep }: Props) {
  const tr = locale === "tr";
  const [drawing, setDrawing] = useState(false);
  const [line, setLine] = useState<Point[]>([]);
  const [caught, setCaught] = useState<number[]>([]);
  const [missed, setMissed] = useState(false);
  const [sign, setSign] = useState<Point[][]>([]);

  const at = (event: PointerEvent<SVGSVGElement>): Point => {
    const box = event.currentTarget.getBoundingClientRect();
    return [Math.round(((event.clientX - box.left) / box.width) * W), Math.round(((event.clientY - box.top) / box.height) * H)];
  };

  const close = (loop: Point[]) => {
    setDrawing(false);
    const all = [...new Set([...caught, ...GHOSTS.flatMap((ghost, index) => (inside(loop, ghost) ? [index] : []))])];
    setMissed(all.length === caught.length);
    setCaught(all);
    setLine([...loop, loop[0]]);
  };

  const begin = (event: PointerEvent<SVGSVGElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrawing(true);
    if (step === 0) setLine([at(event)]);
    else setSign([...sign, [at(event)]]);
  };

  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawing) return;
    const point = at(event);
    const current = step === 0 ? line : sign.at(-1) ?? [];
    const last = current.at(-1);
    if (!last || distance(last, point) < 6) return;
    if (step > 0) {
      setSign([...sign.slice(0, -1), [...current, point]]);
      return;
    }
    // The line closes by itself where it meets its own start or middle, as in the game.
    const meets = current.findIndex((old, index) => index < current.length - 9 && distance(old, point) < 15);
    if (meets >= 0) close(current.slice(meets));
    else setLine([...current, point]);
  };

  const end = () => {
    if (!drawing) return;
    setDrawing(false);
    if (step > 0) return;
    if (line.length > 8 && distance(line[0], line[line.length - 1]) < 60) close(line);
    else {
      setLine([]);
      setMissed(true);
    }
  };

  const go = (next: number) => {
    setLine([]);
    setMissed(false);
    if (next === 0) {
      setCaught([]);
      setSign([]);
    }
    setStep(next);
  };

  const frame = (title: string, text: string, picture: ReactNode, keys: ReactNode, label?: string) => (
    <div className="flex h-full flex-col pb-8 pt-12 text-[15px] leading-snug" style={{ background: MINT, color: INK }}>
      <div className="px-5">
        <p className="font-display text-[27px] font-extrabold leading-[1.05] tracking-tight">{title}</p>
        <p className="mt-2 min-h-[2.75em]" aria-live="polite">{text}</p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={`mt-2 block w-full select-none ${label ? "cursor-crosshair touch-none" : ""}`}
        role="img"
        aria-label={label ?? text}
        {...(label ? { onPointerDown: begin, onPointerMove: move, onPointerUp: end, onPointerCancel: end } : {})}
      >
        {picture}
      </svg>
      <div className="mt-auto flex gap-2.5 px-5">{keys}</div>
    </div>
  );

  const key = (text: string, onClick: () => void, quiet = false, disabled = false) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="min-h-12 flex-1 rounded-2xl px-3 py-2 font-semibold transition-transform active:scale-95 disabled:opacity-40"
      style={quiet ? { background: CREAM, color: INK, border: `2px solid ${INK}` } : { background: LIME, color: INK, border: `2px solid ${INK}` }}
    >
      {text}
    </button>
  );

  if (step === 0) {
    const left = GHOSTS.length - caught.length;
    const text =
      left === 0
        ? tr ? "Hepsi patladı, sokağın ışıkları yandı!" : "All gone, and the street lights are on!"
        : missed
          ? tr ? "Çember kapanmadı ya da içi boş kaldı. Yeniden dene." : "The loop was open or empty. Try again."
          : caught.length
            ? tr ? `${caught.length} hayalet patladı, ${left} kaldı.` : `${caught.length} caught, ${left} to go.`
            : tr ? "Parmağınla çevrelerine bir çember çiz." : "Draw a loop around them with your finger.";
    return frame(
      tr ? "Hayaletleri yakala" : "Circle the ghosts",
      text,
      <>
        <Street />
        {left === 0 ? <rect width={W} height={H} fill="#ffe27a" opacity="0.35" /> : null}
        <Art name="courier" x={54} y={284} size={96} />
        {GHOSTS.map(([x, y], index) => <Art key={index} name="fog" x={x} y={y} size={74} className={caught.includes(index) ? "demo-burst" : undefined} />)}
        {line.length > 1 ? <Neon lines={[line]} color={RED} /> : null}
      </>,
      left === 0
        ? key(tr ? "Şimdi tabelanı çiz" : "Now draw your sign", () => go(1))
        : key(tr ? "Benim için çiz" : "Draw it for me", () => close(RING), true),
      left === 0 ? undefined : tr ? "Çizim alanı: beş hayalet" : "Drawing area with five ghosts",
    );
  }

  if (step === 1) {
    const ready = sign.some((stroke) => stroke.length > 3);
    return frame(
      tr ? "Kendi tabelanı çiz" : "Draw your own sign",
      tr ? "Ne çizersen neona döner. Adının baş harfi olabilir." : "Whatever you draw turns into neon. Try your initial.",
      <>
        <rect width={W} height={H} fill="#1d4a43" />
        {Array.from({ length: 9 }, (_, row) => (
          <g key={row} stroke="#2b5f56" strokeWidth="2">
            <path d={`M0 ${row * 40}H${W}`} />
            {Array.from({ length: 5 }, (_, column) => <path key={column} d={`M${column * 70 + (row % 2) * 35} ${row * 40}v40`} />)}
          </g>
        ))}
        <Neon lines={sign} color={RED} />
      </>,
      <>
        {ready ? key(tr ? "Sil" : "Clear", () => setSign([]), true) : key(tr ? "Hazır yıldız" : "Use a star", () => setSign([STAR]), true)}
        {key(tr ? "Tabelayı as" : "Hang it", () => go(2), false, !ready)}
      </>,
      tr ? "Tabelanı çizeceğin duvar" : "Wall to draw your sign on",
    );
  }

  const hung = sign.some((stroke) => stroke.length > 3) ? sign : [STAR];
  return frame(
    tr ? "Sen uyurken" : "While you sleep",
    tr ? "Tabelan sokağa düştü. Ekibin 8 saate kadar çalışır, bahşişler birikir." : "Your sign landed on the street. Your crew works for up to 8 hours, and the tips add up.",
    <>
      <Street />
      <Art name="courier" x={54} y={292} size={90} />
      <Art name="nurse" x={226} y={292} size={90} />
      {GHOSTS.map(([x, y], index) => <Art key={index} name={index % 2 ? "bat" : "fog"} x={x} y={y} size={70} className="demo-burst" delay={0.9 + index * 0.45} />)}
      <Neon lines={hung} color={RED} className="demo-sign" />
    </>,
    key(tr ? "Baştan dene" : "Play again", () => go(0)),
  );
}
