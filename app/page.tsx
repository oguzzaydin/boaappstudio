import FAQ from "@/components/FAQ";
import HomeStage from "@/components/HomeStage";
import JsonLd from "@/components/JsonLd";
import NeedList from "@/components/NeedList";
import { appTheme, appWords, hasLink, priceLine } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { faqData, faqDataTr } from "@/data/faq";
import { homeCopy, needs } from "@/data/home-copy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import { appListJsonLd, faqNode, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const { title, description } = homeCopy[locale];
  return pageMetadata({ title, description, path: "/", locale, absoluteTitle: true });
}

export default async function Home({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  // `about` is a function, and only plain data can go to the client component.
  const { about, ...copy } = homeCopy[locale];
  const faqs = locale === "tr" ? faqDataTr : faqData;

  const stageApps = apps.map(({ id, icon, storeLinks }) => {
    const { shortName: name, line } = appWords(id, locale);
    const { bg, fg } = appTheme(id);
    return { id, icon, name, line, bg, fg, href: localeHref(`/apps/${id}`, locale), playUrl: hasLink(storeLinks.googlePlay) ? storeLinks.googlePlay : undefined };
  });
  const needItems = needs.flatMap((need) => {
    const base = apps.find(({ id }) => id === need.id);
    const stageApp = stageApps.find(({ id }) => id === need.id);
    if (!base || !stageApp) return [];
    const app = applyAppLocale(base, locale);
    // The tile picture is English, and its position is the same in the Turkish list.
    const position = Math.max(0, base.screenshots.indexOf(appTheme(need.id).tileShot));
    return [{ ...stageApp, need: need[locale], price: priceLine(app.monetization), shot: app.screenshots[position] ?? app.screenshots[0] }];
  });

  return (
    <div lang={locale}>
      <HomeStage key={locale} apps={stageApps} locale={locale} copy={copy} />

      <section id="apps" className="pt-18 lg:pt-28">
        <h2 className="shell display-md pb-9 lg:pb-12">{copy.needsTitle}</h2>
        <NeedList items={needItems} more={copy.more} coming={copy.coming} locale={locale} />
      </section>

      <section id="faq" className="bg-ground">
        <div className="shell section-y grid items-start gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="display-md">{copy.questionsTitle}</h2>
            <p className="mt-6 max-w-[40ch] text-[1.2rem] leading-relaxed">{about(apps.length, stageApps.filter(({ playUrl }) => playUrl).length)}</p>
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
