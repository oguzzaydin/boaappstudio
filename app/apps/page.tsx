import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LocaleSwitch from "@/components/LocaleSwitch";
import Shopfront from "@/components/Shopfront";
import StoreBadge from "@/components/StoreBadge";
import { appPitch } from "@/data/app-pitch";
import { appWords, hasLink, priceLine } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { homeCopy, needs } from "@/data/home-copy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import { shopFor } from "@/data/shops";
import { appListJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const copy = {
  en: {
    home: "Home",
    apps: "Apps",
    title: "All Apps",
    description: (names: string) => `Every app by Boa Apps Studio, with what it does and what it costs: ${names}.`,
    headline: "Every shop on the street",
    lead: "Pick what you need, and we take you to the right door.",
    needs: "What do you need?",
    enter: (name: string) => `See how ${name} works`,
  },
  tr: {
    home: "Ana sayfa",
    apps: "Uygulamalar",
    title: "Tüm Uygulamalar",
    description: (names: string) => `Boa Apps Studio’nun bütün uygulamaları, ne işe yaradıkları ve ücretleri: ${names}.`,
    headline: "Sokaktaki bütün dükkânlar",
    lead: "Sana lazım olanı seç, doğru kapıya götürelim.",
    needs: "Neye ihtiyacın var?",
    enter: (name: string) => `${name} nasıl çalışır?`,
  },
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const names = new Intl.ListFormat(locale).format(apps.map(({ id, name }) => appWords(id, locale).shortName || name));
  return pageMetadata({ title: copy[locale].title, description: copy[locale].description(names), path: "/apps", locale });
}

export default async function AppsPage({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const t = copy[locale];
  const items = apps.map((base) => {
    const app = applyAppLocale(base, locale);
    const words = appWords(app.id, locale);
    return { app, name: words.shortName || app.name, line: words.line || app.tagline, need: needs[app.id]?.[locale], facts: appPitch[app.id]?.[locale].facts };
  });
  const { soon, coming } = homeCopy(locale, items.map(({ name }) => name), 0);

  return (
    <div lang={locale}>
      <section className="evening">
        <div className="shell pb-14 pt-1 lg:pb-20">
          <div className="flex justify-end sm:-ml-3 sm:justify-start"><LocaleSwitch path="/apps" locale={locale} /></div>
          <h1 className="display-lg mt-3 max-w-[12em]">{t.headline}</h1>
          <p className="mt-4 max-w-[52ch] text-xl leading-normal lg:text-[1.4rem]">{t.lead}</p>
          <nav aria-label={t.needs} className="mt-9">
            <ul className="flex flex-wrap gap-3">
              {items.map(({ app, name, need }) => (
                <li key={app.id}>
                  <a href={`#${app.id}`} className="block rounded-[1.25rem] bg-white px-5 py-3 text-[17px] font-semibold text-ink transition-transform hover:-translate-y-0.5">{need ?? name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="street-road h-8" />
      </section>

      <ul className="shell section-y grid gap-x-16 gap-y-20 xl:grid-cols-2">
        {items.map(({ app, name, line, need, facts }, index) => {
          const playUrl = hasLink(app.storeLinks.googlePlay) ? app.storeLinks.googlePlay : undefined;
          return (
            <li key={app.id} id={app.id} className="grid scroll-mt-6 content-start items-start gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
              <Link href={localeHref(`/apps/${app.id}`, locale)} aria-hidden="true" tabIndex={-1} className="block max-w-60 transition-transform hover:-translate-y-1">
                <Shopfront shop={shopFor(app.id, app.icon)} name={name} locale={locale} index={index} soon={playUrl ? undefined : soon} />
              </Link>
              <div>
                {need ? <p className="text-lg font-semibold">“{need}”</p> : null}
                <h2 className="mt-1 font-display text-[2.2rem] font-extrabold leading-tight tracking-tight">{name}</h2>
                <p className="mt-2 max-w-[44ch] text-lg leading-normal text-pretty">{line}</p>
                <ul className="mt-4 grid gap-1.5">
                  {(facts ?? [priceLine(app.monetization)]).map((fact) => (
                    <li key={fact} className="flex items-start gap-2.5 font-semibold">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true"><path d="M4 13L10 19L20 6" fill="none" stroke="#137a4b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      {fact}
                    </li>
                  ))}
                </ul>
                <Link href={localeHref(`/apps/${app.id}`, locale)} className="mt-3 inline-block py-2 text-lg font-semibold underline underline-offset-4">{t.enter(name)}</Link>
                <div className="mt-2">
                  {playUrl ? <StoreBadge store="googlePlay" href={playUrl} appName={app.name} locale={locale} className="h-12" /> : <span className="font-semibold">{coming}</span>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <JsonLd data={breadcrumbJsonLd([{ name: t.home, path: localeHref("/", locale) }, { name: t.apps, path: localeHref("/apps", locale) }])} />
      <JsonLd data={{ "@context": "https://schema.org", ...appListJsonLd(apps) }} />
    </div>
  );
}
