import Image from "next/image";
import Link from "next/link";
import StoreBadge from "@/components/StoreBadge";
import type { StageApp } from "@/components/HomeStage";

type NeedListProps = {
  items: (StageApp & { need: string; price: string; shot: string })[];
  more: string;
  coming: string;
  locale: "en" | "tr";
};

/** One sentence is open at a time. Plain <details>, so all of it is in the HTML and works without JavaScript. */
export default function NeedList({ items, more, coming, locale }: NeedListProps) {
  return (
    <div>
      {items.map((item, index) => (
        <details key={item.id} name="need" open={index === 0} className="need border-t-2 border-ink" style={{ "--need-bg": item.bg, "--need-fg": item.fg } as React.CSSProperties}>
          <summary>
            <div className="shell flex items-center justify-between gap-5 py-5 lg:py-6">
              <h3 className="font-display text-[clamp(1.75rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-tight text-balance">{item.need}</h3>
              <Image src={item.icon} alt="" width={128} height={128} className="h-13 w-13 shrink-0 rounded-[24%] lg:h-16 lg:w-16" />
            </div>
          </summary>
          <div className="shell grid gap-x-16 sm:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="flex flex-col items-start gap-4 pb-10 sm:pb-14 sm:pt-4">
              <p className="font-display text-2xl font-bold">{item.name}</p>
              <p className="max-w-[40ch] text-xl leading-normal text-pretty lg:text-2xl lg:leading-normal">{item.line}</p>
              <p className="font-semibold">{item.price}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                {item.playUrl ? <StoreBadge store="googlePlay" href={item.playUrl} appName={item.name} locale={locale} className="h-14" /> : <span className="font-semibold">{coming}</span>}
                <Link href={item.href} className="py-2 text-lg font-semibold underline underline-offset-4">
                  {more}<span className="sr-only">: {item.name}</span>
                </Link>
              </div>
            </div>
            <div className="mx-auto h-[300px] w-[240px] overflow-hidden rounded-t-[1.75rem] sm:h-[340px] sm:self-end lg:h-[400px] lg:w-[300px]">
              <Image src={item.shot} alt="" width={600} height={1067} sizes="300px" className="block w-full" />
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
