import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FAQ from "@/components/FAQ";
import HowItWorks from "@/components/HowItWorks";
import LocaleSwitch from "@/components/LocaleSwitch";
import ScreenshotStrip from "@/components/ScreenshotStrip";
import { appTheme } from "@/data/app-themes";
import type { AppPitch } from "@/data/app-pitch";
import type { AppData } from "@/data/apps";
import type { LegalLocale } from "@/data/rollbye-legal";

type AppPitchPageProps = {
  app: AppData;
  pitch: AppPitch;
  locale: LegalLocale;
  labels: {
    allApps: string;
    howItWorks: string;
    screenshots: string;
    features: string;
    askUs: string;
    getIt: string;
    status: string;
    version: string;
    questions: string;
  };
  storeBadges: ReactNode;
  legalLinks: { label: string; href: string }[];
};

/** App page as a landing page: what it is, a playable phone, why, for whom, and every question. */
export default function AppPitchPage({ app, pitch, locale, labels, storeBadges, legalLinks }: AppPitchPageProps) {
  const theme = appTheme(app.id);
  const [heroShot, ...moreShots] = app.screenshots;

  return (
    <div lang={locale} style={{ color: theme.ink }}>
      <section style={{ background: theme.bg, color: theme.fg }}>
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link href="/apps" className="py-2.5 font-semibold underline underline-offset-4">{labels.allApps}</Link>
            <LocaleSwitch path={`/apps/${app.id}`} locale={locale} />
          </div>
          <div className="grid gap-10 pt-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col items-start self-center lg:pb-16">
              <h1>
                <span className="flex items-center gap-3 text-lg font-semibold">
                  <Image src={app.icon} alt="" width={96} height={96} priority className="h-12 w-12 rounded-[24%]" />
                  {app.name}
                </span>
                <span className="display-lg mt-5 block">{pitch.headline}</span>
              </h1>
              <p className="mt-6 max-w-[46ch] text-xl leading-normal text-pretty">{pitch.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {storeBadges}
                <a href="#try" className="py-2 text-lg font-semibold underline underline-offset-4">{labels.howItWorks}</a>
              </div>
              <p className="mt-4 font-semibold">{labels.status}</p>
            </div>
            {heroShot ? (
              <div className="mx-auto w-[78%] max-w-[380px] self-end overflow-hidden rounded-t-[2.25rem]">
                <Image src={heroShot} alt={app.screenshotAlts?.[0] ?? app.name} width={800} height={1422} priority sizes="(min-width: 1024px) 380px, 78vw" className="block aspect-[1/1.55] w-full object-cover object-top" />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 text-center text-lg font-semibold text-white lg:grid-cols-4" style={{ background: theme.ink }}>
        {pitch.facts.map((fact) => (
          <li key={fact} className="grid place-items-center px-4 py-5 text-balance">{fact}</li>
        ))}
      </ul>

      <HowItWorks id={app.id} locale={locale} title={labels.howItWorks} hint={pitch.tryIt} phoneLabel={labels.howItWorks} steps={theme.steps[locale]} bg={theme.bg} fg={theme.fg} />

      <section style={{ background: theme.band, color: "#fff" }} className="overflow-hidden">
        <div className="shell pb-14 pt-20 lg:pt-28">
          <h2 className="display-md">{pitch.why}</h2>
          <ul className="mt-12 grid gap-x-20 gap-y-11 md:grid-cols-2">
            {pitch.reasons.map(({ title, text }) => (
              <li key={title}>
                <h3 className="font-display text-[2rem] font-extrabold leading-tight tracking-tight">{title}</h3>
                <p className="mt-2 max-w-[46ch] text-lg leading-relaxed text-pretty">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="pb-16 lg:pb-24">
          <h2 className="sr-only">{labels.screenshots}</h2>
          <ScreenshotStrip screenshots={moreShots} alts={app.screenshotAlts?.slice(1)} appName={app.name} offset={1} label={labels.screenshots} />
        </div>
      </section>

      <section className="shell section-y">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          {[
            { title: pitch.goodTitle, items: pitch.good, yes: true },
            { title: pitch.notTitle, items: pitch.notFor, yes: false },
          ].map(({ title, items, yes }) => (
            <div key={title}>
              <h2 className="display-md">{title}</h2>
              <ul className="mt-7 grid gap-4 text-xl leading-normal">
                {items.map((item) => (
                  <li key={item} className="grid grid-cols-[2rem_1fr] gap-3">
                    <svg viewBox="0 0 32 32" className="mt-0.5 h-7 w-7" aria-hidden="true">
                      <circle cx="16" cy="16" r="16" fill={yes ? "#137a4b" : "#d9dde8"} />
                      <path d={yes ? "M9 17L14 22L23 11" : "M11 11L21 21M21 11L11 21"} fill="none" stroke={yes ? "#fff" : theme.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <details className="mt-16 text-lg">
          <summary className="inline-block py-2 font-semibold underline underline-offset-4">{labels.features}</summary>
          <ul className="mt-4 grid list-disc gap-x-20 gap-y-2 pl-6 md:grid-cols-2">
            {app.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </details>
      </section>

      <section id="faq" className="bg-ground">
        <div className="shell section-y">
          <h2 className="display-md">{labels.questions}</h2>
          <div className="mt-12 grid gap-14 lg:grid-cols-3 lg:gap-12">
            {pitch.questions.map(({ title, known, more }) => (
              <div key={title}>
                <p className="mb-5 font-display text-[1.75rem] font-extrabold tracking-tight">{title}</p>
                <FAQ items={[...known.flatMap((index) => app.faqs?.[index] ?? []), ...more]} />
              </div>
            ))}
          </div>
          <p className="mt-12 text-lg">
            {labels.askUs}{" "}
            <a href={`mailto:support@boaappstudio.com?subject=${encodeURIComponent(`Support Request for ${app.name}`)}`} className="font-semibold underline underline-offset-4">support@boaappstudio.com</a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-lg">
            {legalLinks.map(({ label, href }) => (
              <li key={href}><Link href={href} className="inline-block py-2 font-semibold underline underline-offset-4">{label}</Link></li>
            ))}
            <li className="py-2">{labels.version}</li>
          </ul>
        </div>
      </section>

      <section style={{ background: theme.bg, color: theme.fg }}>
        <div className="shell flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between lg:py-20">
          <h2 className="display-md">{labels.getIt}</h2>
          {storeBadges}
        </div>
      </section>
    </div>
  );
}
