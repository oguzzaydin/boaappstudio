import Image from "next/image";
import Link from "next/link";
import { appThemes } from "@/data/app-themes";
import { apps } from "@/data/apps";

type Point = [number, number];

/** Order along the body, from the tail to the head. Up to seven apps fit. */
const order = ["fakeincomingcall", "rollbye", "cengel-bulmaca", "sanayuruyorum", "kasetro", "outdex", "lumpalarm"];

const GREEN = "#0b5d43";
const SPOT = "#6fcb97";

const desktop = {
  width: 1440,
  height: 570,
  body: "M-60 130H1310A150 150 0 0 1 1310 430H300",
  bodyWidth: 86,
  points: [[210, 130], [527, 130], [843, 130], [1160, 130], [1130, 430], [813, 430], [496, 430]] as Point[],
  spots: [[24, 130], [368, 130], [685, 130], [1001, 130], [971, 430], [654, 430]] as Point[],
  turn: "M1318 130A150 150 0 0 1 1318 430",
  scale: 1,
  head: "translate(300 430)",
  icon: 136,
  className: "hidden md:block",
  labelClass: "mt-[clamp(20px,2.4vw,34px)] text-[clamp(14px,1.25vw,18px)]",
  sizes: "10vw",
};

const phone = {
  width: 390,
  height: 870,
  body: "M-60 110H311A110 110 0 0 1 311 330H79A110 110 0 0 0 79 550H311A110 110 0 0 1 311 770H120",
  bodyWidth: 55,
  points: [[80, 110], [225, 110], [310, 330], [165, 330], [80, 550], [225, 550], [225, 770]] as Point[],
  spots: [] as Point[],
  turn: null,
  scale: 0.64,
  head: "translate(130 770) scale(0.64)",
  icon: 88,
  className: "md:hidden",
  labelClass: "mt-4 text-sm",
  sizes: "23vw",
};

/** The body around a swallowed app, centred on 0,0. */
const LUMP =
  "M-138-43C-100-43-92-54-88-66C-82-84-62-92-36-92H36C62-92 82-84 88-66C92-54 100-43 138-43V43C100 43 92 54 88 66C82 84 62 92 36 92H-36C-62 92-82 84-88 66C-92 54-100 43-138 43Z";

function Boa({ layout }: { layout: typeof desktop | typeof phone }) {
  const { width, height } = layout;
  const swallowed = order
    .map((id) => apps.find((app) => app.id === id))
    .filter((app) => app !== undefined)
    .slice(0, layout.points.length);

  return (
    <div className={`relative w-full overflow-hidden ${layout.className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d={layout.body} fill="none" stroke={GREEN} strokeWidth={layout.bodyWidth} strokeLinecap="round" />
        {swallowed.map((app, index) => (
          <path
            key={app.id}
            d={LUMP}
            fill={GREEN}
            transform={`translate(${layout.points[index].join(" ")}) scale(${layout.scale})`}
          />
        ))}
        {layout.spots.map(([x, y]) =>
          [-34, 0, 34].map((dx) => <circle key={`${x}-${y}-${dx}`} cx={x + dx} cy={y} r="8" fill={SPOT} />)
        )}
        {layout.turn ? (
          <path d={layout.turn} fill="none" stroke={SPOT} strokeWidth="16" strokeLinecap="round" strokeDasharray="0 36" />
        ) : null}
        <g transform={layout.head}>
          <path
            d="M-128 8H-196M-196 8L-222 -12M-196 8L-222 28"
            fill="none"
            stroke="#e8364f"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M40 -44C0 -44 -14 -68 -66 -68C-116 -68 -144 -38 -144 2C-144 42 -114 64 -66 64C-14 64 0 44 40 44Z" fill={GREEN} />
          <circle cx="-72" cy="-20" r="24" fill="#ffd23f" />
          <rect x="-78" y="-36" width="12" height="32" rx="6" fill="#0a2b21" />
          <path d="M-138 26Q-104 40 -72 30" fill="none" stroke={SPOT} strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>

      <ul>
        {swallowed.map((app, index) => {
          const [x, y] = layout.points[index];
          return (
            <li
              key={app.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(x / width) * 100}%`,
                top: `${(y / height) * 100}%`,
                width: `${(layout.icon / width) * 100}%`,
              }}
            >
              <Link href={`/apps/${app.id}`} className="group block">
                <Image
                  src={app.icon}
                  alt=""
                  width={512}
                  height={512}
                  sizes={layout.sizes}
                  className="block aspect-square w-full rounded-[23%] transition-transform duration-200 group-hover:scale-110"
                />
                <span className={`absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap font-semibold ${layout.labelClass}`}>
                  {appThemes[app.id].shortName}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function BoaHero() {
  return (
    <nav aria-label="Apps">
      <Boa layout={desktop} />
      <Boa layout={phone} />
    </nav>
  );
}
