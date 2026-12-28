import Image from "next/image";
import Link from "next/link";
import StoreBadge from "@/components/StoreBadge";
import { appTheme, hasLink, priceLine } from "@/data/app-themes";
import { apps } from "@/data/apps";

/** What a visitor may be looking for, and the app that does it. Apps that are not here are left out. */
const needs: [id: string, need: string][] = [
  ["fakeincomingcall", "I want to get out of here"],
  ["outdex", "I scroll too much"],
  ["rollbye", "My photos are a mess"],
  ["lumpalarm", "I can’t get up in the morning"],
  ["sanayuruyorum", "I miss someone"],
  ["cengel-bulmaca", "I want a real Turkish crossword"],
  ["kasetro", "My home screen is boring"],
];

export default function NeedList() {
  return (
    <ul className="grid gap-4">
      {needs.map(([id, need]) => {
        const app = apps.find((item) => item.id === id);
        if (!app) return null;
        const theme = appTheme(id);
        const playUrl = app.storeLinks.googlePlay;
        return (
          <li key={id} className="group relative grid gap-x-12 overflow-hidden rounded-[2rem] px-7 pt-8 sm:grid-cols-[minmax(0,1fr)_210px] sm:px-11 sm:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_240px]" style={{ background: theme.bg, color: theme.fg }}>
            <h3 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-tight text-balance sm:self-end sm:pt-11 lg:self-center lg:py-14">
              <Link href={`/apps/${id}`} className="after:absolute after:inset-0">
                “{need}”
              </Link>
            </h3>
            <div className="flex flex-col items-start pb-8 pt-6 sm:col-start-1 sm:pb-11 lg:col-start-2 lg:row-start-1 lg:self-center lg:py-11">
              <p className="flex items-center gap-3 text-xl font-bold">
                <Image src={app.icon} alt="" width={80} height={80} className="h-10 w-10 rounded-[24%]" />
                {theme.shortName}
              </p>
              <p className="mt-3 text-lg leading-normal text-pretty">{theme.line}</p>
              <p className="mt-2 font-semibold">{priceLine(app.monetization)}</p>
              <div className="relative z-10 mt-4">
                {hasLink(playUrl) ? <StoreBadge store="googlePlay" href={playUrl} appName={app.name} /> : <span className="font-semibold">Coming to Google Play</span>}
              </div>
            </div>
            <div className="relative h-64 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:h-auto lg:col-start-3 lg:row-span-1">
              <Image src={theme.tileShot} alt="" width={480} height={853} sizes="240px" className="absolute left-1/2 top-0 w-[210px] -translate-x-1/2 rounded-t-3xl transition-transform duration-300 group-hover:-translate-y-2 sm:top-10 lg:w-[240px]" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
