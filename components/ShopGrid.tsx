import Link from "next/link";
import Shopfront from "@/components/Shopfront";
import StoreBadge from "@/components/StoreBadge";
import { localeHref, type LegalLocale } from "@/data/rollbye-legal";
import type { Shop } from "@/data/shops";

export type ShopItem = { id: string; name: string; line: string; need?: string; price: string; href: string; playUrl?: string; shop: Shop };

type ShopGridProps = {
  items: ShopItem[];
  locale: LegalLocale;
  copy: Record<"soon" | "coming" | "lotTitle" | "lotText" | "lotLink", string>;
};

// The empty plot takes the places left in the last row, for 2, 3 and 4 columns.
const two = ["hidden", "flex col-span-1"];
const three = ["md:hidden", "md:flex md:col-span-1", "md:flex md:col-span-2"];
const four = ["xl:hidden", "xl:flex xl:col-span-1", "xl:flex xl:col-span-2", "xl:flex xl:col-span-3"];
const rest = (count: number, columns: number) => (columns - (count % columns)) % columns;

export default function ShopGrid({ items, locale, copy }: ShopGridProps) {
  const count = items.length;
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-11 sm:gap-x-8 md:grid-cols-3 md:gap-y-16 xl:grid-cols-4">
      {items.map((item, index) => (
        <li key={item.id} className="group relative flex flex-col items-start">
          <Shopfront shop={item.shop} name={item.name} locale={locale} index={index + 3} soon={item.playUrl ? undefined : copy.soon} className="w-full transition-transform duration-200 group-hover:-translate-y-1.5" />
          <h3 className="mt-5 font-display text-[1.3rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-[1.7rem]">
            <Link href={item.href} className="after:absolute after:inset-0">
              <span className="sr-only">{item.name}: </span>
              {item.need ? `“${item.need}”` : item.name}
            </Link>
          </h3>
          <p className="mt-2.5 text-[15px] leading-snug text-pretty sm:text-lg sm:leading-normal">{item.line}</p>
          <p className="mb-4 mt-2 text-[15px] font-semibold sm:text-base">{item.price}</p>
          <div className="relative z-10 mt-auto">
            {item.playUrl ? <StoreBadge store="googlePlay" href={item.playUrl} appName={item.name} locale={locale} className="h-11 sm:h-12" /> : <span className="font-semibold">{copy.coming}</span>}
          </div>
        </li>
      ))}
      <li className={`shop-lot flex-col justify-center p-4 sm:p-7 ${two[rest(count, 2)]} ${three[rest(count, 3)]} ${four[rest(count, 4)]}`}>
        <p className="font-display text-[1.3rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-[1.7rem]">{copy.lotTitle}</p>
        <p className="mt-2.5 text-[15px] leading-snug sm:text-lg sm:leading-normal">{copy.lotText}</p>
        <Link href={localeHref("/support", locale)} className="mt-2 self-start py-2 font-semibold underline underline-offset-4">{copy.lotLink}</Link>
      </li>
    </ul>
  );
}
