import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { LegalLocale } from "@/data/rollbye-legal";
import { inLocale, type Shop } from "@/data/shops";

type ShopfrontProps = {
  shop: Shop;
  name: string;
  locale: LegalLocale;
  /** Position on the street. Sets the height of the roof and when the window changes. */
  index?: number;
  roof?: boolean;
  /** Text on the shutter of an app that is not out yet. */
  soon?: string;
  className?: string;
  /** Replaces what stands in the window. */
  children?: ReactNode;
};

const ROOFS = [8, 26, 14, 34, 20];

/** One app as a shop. All sizes follow the width of the shop, so it works from 150 to 600 pixels. */
export default function Shopfront({ shop, name, locale, index = 0, roof, soon, className = "", children }: ShopfrontProps) {
  const vars = {
    "--wall": shop.wall,
    "--sign": shop.sign,
    "--back": shop.back,
    ...(shop.awning ? { "--awning-1": shop.awning[0], "--awning-2": shop.awning[1] } : {}),
    "--name": `${Math.min(13.5, 178 / name.length)}cqw`,
    "--wait": `${(index % 7) * -1.7}s`,
  } as CSSProperties;

  return (
    <div className={`shop ${className}`} style={vars}>
      <div className="shop-front">
        {roof ? <div className="shop-roof" style={{ paddingTop: `${ROOFS[index % ROOFS.length]}cqw` }}><i /><i /><i /></div> : null}
        <div className="shop-sign">{name}</div>
        <div className="shop-awning" />
        <div className="shop-window">
          {children ?? (
            <>
              {shop.art.map(({ src, style }) => (
                <Image key={src} src={inLocale(src, locale)} alt="" width={300} height={300} sizes="300px" unoptimized={src.endsWith(".svg")} className="absolute h-auto max-w-none" style={style} />
              ))}
              {shop.screen ? (
                <div className="shop-screen">
                  <Image src={inLocale(shop.screen, locale)} alt="" width={480} height={900} sizes="300px" />
                </div>
              ) : null}
            </>
          )}
          {soon ? <div className="shop-shutter"><span>{soon}</span></div> : null}
        </div>
      </div>
    </div>
  );
}
