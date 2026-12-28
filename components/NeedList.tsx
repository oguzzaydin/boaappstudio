import Image from "next/image";
import Link from "next/link";
import type { HomeApp } from "@/components/HomePhone";
import StoreBadge from "@/components/StoreBadge";

type NeedListProps = {
  items: (HomeApp & { need: string; price: string; shot: string })[];
  coming: string;
  locale: "en" | "tr";
};

export default function NeedList({ items, coming, locale }: NeedListProps) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
          <li key={item.id} className="group relative grid gap-x-12 overflow-hidden rounded-[2rem] px-7 pt-8 sm:grid-cols-[minmax(0,1fr)_210px] sm:px-11 sm:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_240px]" style={{ background: item.bg, color: item.fg }}>
            <h3 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-tight text-balance sm:self-end sm:pt-11 lg:self-center lg:py-14">
              <Link href={item.href} className="after:absolute after:inset-0">
                “{item.need}”
              </Link>
            </h3>
            <div className="flex flex-col items-start pb-8 pt-6 sm:col-start-1 sm:pb-11 lg:col-start-2 lg:row-start-1 lg:self-center lg:py-11">
              <p className="flex items-center gap-3 text-xl font-bold">
                <Image src={item.icon} alt="" width={80} height={80} className="h-10 w-10 rounded-[24%]" />
                {item.name}
              </p>
              <p className="mt-3 text-lg leading-normal text-pretty">{item.line}</p>
              <p className="mt-2 font-semibold">{item.price}</p>
              <div className="relative z-10 mt-4">
                {item.playUrl ? <StoreBadge store="googlePlay" href={item.playUrl} appName={item.name} locale={locale} /> : <span className="font-semibold">{coming}</span>}
              </div>
            </div>
            <div className="relative h-64 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:h-auto lg:col-start-3 lg:row-span-1">
              <Image src={item.shot} alt="" width={480} height={853} sizes="240px" className="absolute left-1/2 top-0 w-[210px] -translate-x-1/2 rounded-t-3xl transition-transform duration-300 group-hover:-translate-y-2 sm:top-10 lg:w-[240px]" />
            </div>
          </li>
      ))}
    </ul>
  );
}
