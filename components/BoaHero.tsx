import Image from "next/image";
import Link from "next/link";
import { appThemes } from "@/data/app-themes";
import { apps } from "@/data/apps";

type Point = [number, number];

/** Order along the body, from the tail to the head. Up to seven apps fit. */
const order = ["fakeincomingcall", "rollbye", "cengel-bulmaca", "kasetro", "sanayuruyorum", "outdex", "lumpalarm"];

const GREEN = "#0b5d43";
const SPOT = "#6fcb97";

/** One slim row, so the apps below are visible without scrolling far. */
const desktop = {
  width: 1440,
  height: 160,
  body: "M-60 64H1256",
  bodyWidth: 48,
  points: [[174, 64], [342, 64], [510, 64], [678, 64], [846, 64], [1014, 64], [1182, 64]] as Point[],
  spots: [[50, 64], [72, 64], [258, 64], [426, 64], [594, 64], [762, 64], [930, 64], [1098, 64]] as Point[],
  scale: 0.56,
  // The drawing looks left. The minus turns it to the right, where the body ends.
  head: "translate(1256 64) scale(-0.6 0.6)",
  icon: 76,
  className: "hidden md:block",
  labelClass: "mt-[1.7vw] text-[clamp(12px,1.4vw,18px)]",
  sizes: "6vw",
};

const phone = {
  width: 390,
  height: 366,
  body: "M-60 48H311A62 62 0 0 1 311 172H79A62 62 0 0 0 79 296H268",
  bodyWidth: 36,
  points: [[66, 48], [160, 48], [253, 48], [250, 172], [140, 172], [130, 296], [226, 296]] as Point[],
  spots: [] as Point[],
  scale: 0.42,
  head: "translate(268 296) scale(-0.45 0.45)",
  icon: 60,
  className: "md:hidden",
  labelClass: "mt-[4vw] text-[clamp(12px,3.6vw,14px)]",
  sizes: "16vw",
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
        {layout.spots.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" fill={SPOT} />
        ))}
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
