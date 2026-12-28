import Link from "next/link";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import LocaleSwitch from "@/components/LocaleSwitch";
import ShopGrid, { type ShopItem } from "@/components/ShopGrid";
import Shopfront from "@/components/Shopfront";
import Street from "@/components/Street";
import { appWords, hasLink, priceLine } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { faqData, faqDataTr } from "@/data/faq";
import { homeCopy, needs } from "@/data/home-copy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale, type LegalLocale } from "@/data/rollbye-legal";
import { shopFor } from "@/data/shops";
import { appListJsonLd, faqNode, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

function homeData(locale: LegalLocale) {
  const items: ShopItem[] = apps.map((base) => {
    const { id, name, tagline, icon, monetization, storeLinks } = applyAppLocale(base, locale);
    const words = appWords(id, locale);
    return {
      id,
      name: words.shortName || name,
      line: words.line || tagline,
      need: needs[id]?.[locale],
      price: priceLine(monetization),
      href: localeHref(`/apps/${id}`, locale),
      playUrl: hasLink(storeLinks.googlePlay) ? storeLinks.googlePlay : undefined,
      shop: shopFor(id, icon),
    };
  });
  const copy = homeCopy(locale, items.map(({ name }) => name), items.filter(({ playUrl }) => playUrl).length);
  return { items, copy };
}

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const { title, description } = homeData(locale).copy;
  return pageMetadata({ title, description, path: "/", locale, absoluteTitle: true });
}

export default async function Home({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const { items, copy } = homeData(locale);
  const faqs = locale === "tr" ? faqDataTr : faqData;

  return (
    <div lang={locale}>
      <section className="evening overflow-hidden">
        <div className="shell relative pb-6 pt-1">
          <div className="flex justify-end sm:-ml-3 sm:justify-start"><LocaleSwitch path="/" locale={locale} /></div>
          <h1 className="display-lg mt-3 max-w-[12em]">{copy.headline}</h1>
          <p className="mt-4 max-w-[62ch] text-xl leading-normal lg:text-[1.4rem]">{copy.lead}</p>
          <div className="moon" aria-hidden="true" />
        </div>
        <Street labels={copy}>
          {items.map(({ id, name, line, href, playUrl, shop }, index) => (
            <li key={id}>
              <Link href={href} aria-label={`${name}: ${line}`} className="block">
                <Shopfront shop={shop} name={name} locale={locale} index={index} roof soon={playUrl ? undefined : copy.soon} />
              </Link>
            </li>
          ))}
        </Street>
      </section>

      <section id="apps" className="shell section-y">
        <h2 className="display-md mb-10 lg:mb-14">{copy.appsTitle}</h2>
        <ShopGrid items={items} locale={locale} copy={copy} />
      </section>

      <section id="faq" className="bg-ground">
        <div className="shell section-y grid items-start gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="display-md">{copy.questionsTitle}</h2>
            <p className="mt-6 max-w-[40ch] text-[1.2rem] leading-relaxed">{copy.about}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [organizationJsonLd(), websiteJsonLd(), appListJsonLd(apps), faqNode(faqs)],
        }}
      />
    </div>
  );
}
