import Image from "next/image";
import Link from "next/link";
import StoreBadge from "@/components/StoreBadge";
import { appTheme, hasLink, priceLine } from "@/data/app-themes";
import { apps, type AppData } from "@/data/apps";

type Layout = { span: string; shape: "wide" | "narrow" | "tall" };

/** Tile order and size. An app that is not here gets a tall tile at the end. */
const layouts: Record<string, Layout> = {
  lumpalarm: { span: "lg:col-span-7", shape: "wide" },
  sanayuruyorum: { span: "lg:col-span-5", shape: "narrow" },
  rollbye: { span: "lg:col-span-5", shape: "narrow" },
  outdex: { span: "lg:col-span-7", shape: "wide" },
  fakeincomingcall: { span: "lg:col-span-4", shape: "tall" },
  "cengel-bulmaca": { span: "lg:col-span-4", shape: "tall" },
  // Not on Google Play yet, so it comes last.
  kasetro: { span: "lg:col-span-4", shape: "tall" },
};
const tall: Layout = { span: "lg:col-span-4", shape: "tall" };
const order = Object.keys(layouts);

const shotClass = {
  wide: "lg:absolute lg:right-9 lg:top-14 lg:m-0 lg:w-[280px]",
  narrow: "lg:absolute lg:-bottom-8 lg:right-8 lg:m-0 lg:w-[190px]",
  tall: "",
};
const copyClass = {
  wide: "lg:max-w-[calc(100%-320px)] lg:min-h-[540px]",
  narrow: "lg:max-w-[calc(100%-222px)] lg:min-h-[540px]",
  tall: "",
};

function AppTile({ app }: { app: AppData }) {
  const theme = appTheme(app.id);
  const { span, shape } = layouts[app.id] ?? tall;
  const playUrl = app.storeLinks.googlePlay;

  return (
    <li
      className={`relative flex flex-col overflow-hidden rounded-[2.5rem] sm:max-lg:last:odd:col-span-2 ${span}`}
      style={{ background: theme.bg, color: theme.fg }}
    >
      <div className={`flex flex-col items-start gap-4 p-7 lg:p-10 ${copyClass[shape]}`}>
        <Image
          src={app.icon}
          alt=""
          width={72}
          height={72}
          className="rounded-[23%]"
          style={{ boxShadow: `0 0 0 3px ${theme.fg}22` }}
        />
        <h3 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-[1.02] tracking-tight">
          <Link href={`/apps/${app.id}`} className="after:absolute after:inset-0">
            {theme.shortName || app.name}
          </Link>
        </h3>
        <p className="text-lg leading-normal text-pretty">{theme.line || app.description}</p>
        <p className="text-[15px] font-semibold">{priceLine(app.monetization)}</p>
        <div className="relative z-10 mt-auto pt-3">
          {hasLink(playUrl) ? (
            <StoreBadge store="googlePlay" href={playUrl} appName={app.name} />
          ) : (
            <span className="font-semibold">Coming to Google Play</span>
          )}
        </div>
      </div>
      <Image
        src={theme.tileShot || app.screenshots[0]}
        alt=""
        width={560}
        height={996}
        sizes="(min-width: 1024px) 280px, 60vw"
        className={`mx-auto -mb-28 mt-auto w-[64%] max-w-[300px] rounded-[1.75rem] ${shotClass[shape]}`}
      />
    </li>
  );
}

export default function AppList() {
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length);
  const sorted = [...apps].sort((a, b) => rank(a.id) - rank(b.id));

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
      {sorted.map((app) => (
        <AppTile key={app.id} app={app} />
      ))}
    </ul>
  );
}
