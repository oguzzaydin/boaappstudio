"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Node = [column: number, row: number];
export type BoardApp = { id: string; name: string; icon: string };
export type BoardLayout = { columns: number; rows: number; dx: number; dy: number; spots: Node[]; start: Node[]; className: string };

type Boa = {
  /** Every point the head has visited or will visit. */
  route: Node[];
  /** How far along the route the head is. */
  head: number;
  eaten: string[];
  goal: string | null;
};

const SPEED = 11; // points a second
const same = (a: Node, b: Node) => a[0] === b[0] && a[1] === b[1];
const bodyLength = (eaten: number) => 3.6 + eaten * 1.3;

function at(route: Node[], distance: number): Node {
  const d = Math.max(0, Math.min(route.length - 1, distance));
  const i = Math.floor(d);
  const [ax, ay] = route[i];
  const [bx, by] = route[Math.min(i + 1, route.length - 1)];
  return [ax + (bx - ax) * (d - i), ay + (by - ay) * (d - i)];
}

/** Shortest way on the grid, around the other apps and, when there is one, around the body. */
function findWay(from: Node, to: Node, { columns, rows, spots }: BoardLayout, body: Node[]): Node[] {
  const search = (blocked: Node[]) => {
    const queue: Node[][] = [[from]];
    const seen = new Set([from.join()]);
    for (let way = queue.shift(); way; way = queue.shift()) {
      const [column, row] = way[way.length - 1];
      if (same([column, row], to)) return way.slice(1);
      for (const next of [[column + 1, row], [column - 1, row], [column, row + 1], [column, row - 1]] as Node[]) {
        const inside = next[0] >= 0 && next[1] >= 0 && next[0] < columns && next[1] < rows;
        if (!inside || seen.has(next.join()) || (!same(next, to) && blocked.some((node) => same(node, next)))) continue;
        seen.add(next.join());
        queue.push([...way, next]);
      }
    }
    return null;
  };
  return search([...spots, ...body]) ?? search(spots) ?? [to];
}

type BoaBoardProps = { apps: BoardApp[]; layout: BoardLayout; label: string; color: string; eye: string; onEat: (id: string) => void };

/** The old phone game, with our apps as the food. Tap an app and the boa goes and swallows it. */
export default function BoaBoard({ apps, layout, label, color, eye, onEat }: BoaBoardProps) {
  const { columns, rows, dx, dy, spots, start } = layout;
  const [boa, setBoa] = useState<Boa>({ route: start, head: 0, eaten: [], goal: null });
  const width = columns * dx;
  const height = rows * dy;
  const place = ([column, row]: Node): Node => [(column + 0.5) * dx, (row + 0.5) * dy];

  useEffect(() => {
    const end = boa.route.length - 1;
    if (boa.head >= end) return;
    const began = performance.now();
    const frame = requestAnimationFrame((now) => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const head = still ? end : Math.min(end, boa.head + (Math.max(8, Math.min(50, now - began + 8)) / 1000) * SPEED);
      if (head < end || !boa.goal) return setBoa({ ...boa, head });
      setBoa({ ...boa, head, goal: null, eaten: boa.eaten.includes(boa.goal) ? boa.eaten : [...boa.eaten, boa.goal] });
      onEat(boa.goal);
    });
    return () => cancelAnimationFrame(frame);
  }, [boa, onEat]);

  const send = (id: string, spot: Node) => {
    const passed = boa.route.slice(0, Math.ceil(boa.head) + 1);
    const from = passed[passed.length - 1];
    if (same(from, spot)) return onEat(id);
    const body = passed.slice(-Math.ceil(bodyLength(boa.eaten.length)));
    setBoa({ ...boa, route: [...passed, ...findWay(from, spot, layout, body)], goal: id });
  };

  const tail = Math.max(0, boa.head - bodyLength(boa.eaten.length));
  const points = [at(boa.route, tail), ...boa.route.slice(Math.floor(tail) + 1, Math.ceil(boa.head)), at(boa.route, boa.head)].map(place);
  const [hx, hy] = points[points.length - 1];
  const [bx, by] = place(at(boa.route, boa.head - 0.05));
  const angle = (Math.atan2(hy - by, hx - bx) * 180) / Math.PI;

  return (
    <div className={`relative w-full ${layout.className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <ul aria-label={label}>
        {apps.map((app, index) => {
          const spot = spots[index];
          if (!spot) return null;
          const [x, y] = place(spot);
          const eaten = boa.eaten.includes(app.id);
          return (
            <li key={app.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%`, width: `${(68 / width) * 100}%` }}>
              <button type="button" onClick={() => send(app.id, spot)} className="group block w-full">
                <Image src={app.icon} alt="" width={160} height={160} className={`aspect-square w-full rounded-[24%] transition duration-200 group-hover:scale-110 group-active:scale-90 ${eaten ? "opacity-35" : ""}`} />
                <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold leading-none min-[360px]:text-[13px] lg:text-[15px]">{app.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {Array.from({ length: columns * rows }, (_, index): Node => [index % columns, Math.floor(index / columns)])
          .filter((node) => !spots.some((spot) => same(spot, node)))
          .map((node) => {
            const [x, y] = place(node);
            return <circle key={node.join()} cx={x} cy={y} r="2.5" fill="currentColor" opacity="0.28" />;
          })}
        <polyline points={points.map((point) => point.join()).join(" ")} fill="none" stroke={color} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        {boa.eaten.map((id, index) => {
          const app = apps.find((item) => item.id === id);
          const distance = boa.head - 1.5 - (boa.eaten.length - 1 - index) * 1.3;
          if (!app || distance < 0) return null;
          const [x, y] = place(at(boa.route, distance));
          return (
            <g key={id} transform={`translate(${x} ${y})`}>
              <circle r="25" fill={color} />
              <image href={app.icon} x="-16" y="-16" width="32" height="32" />
            </g>
          );
        })}
        <g transform={`translate(${hx} ${hy}) rotate(${angle})`}>
          <path d="M22 0H36M36 0L43 -6M36 0L43 6" stroke="#ff5a4e" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="-16" y="-18" width="44" height="36" rx="18" fill={color} />
          <circle cx="12" cy="-8" r="4.5" fill={eye} />
          <circle cx="12" cy="8" r="4.5" fill={eye} />
        </g>
      </svg>
    </div>
  );
}
