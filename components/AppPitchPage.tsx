import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FAQ from "@/components/FAQ";
import HowItWorks from "@/components/HowItWorks";
import LocaleSwitch from "@/components/LocaleSwitch";
import MotionButton from "@/components/MotionButton";
import ScreenLoop from "@/components/ScreenLoop";
import ScreenshotStrip from "@/components/ScreenshotStrip";
import Shopfront from "@/components/Shopfront";
import YouTubeLite from "@/components/YouTubeLite";
import { appTheme, appWords } from "@/data/app-themes";
import type { AppPitch } from "@/data/app-pitch";
import type { AppData } from "@/data/apps";
import { localeHref, type LegalLocale } from "@/data/rollbye-legal";
import { inLocale, shopFor } from "@/data/shops";

type AppPitchPageProps = {
  app: AppData;
  pitch: AppPitch;
  locale: LegalLocale;
  labels: {
    allApps: string;
    howItWorks: string;
    screenshots: string;
    preview: string;
    features: string;
    askUs: string;
    getIt: string;
    comingToPlay: string;
    status: string;
    version: string;
    questions: string;
    pause: string;
    play: string;
  };
  storeBadges: ReactNode;
  legalLinks: { label: string; href: string }[];
};

/** App page as a landing page: what it is, a playable phone, why, for whom, and every question. */
export default function AppPitchPage({ app, pitch, locale, labels, storeBadges, legalLinks }: AppPitchPageProps) {
  const theme = appTheme(app.id);
  const shop = shopFor(app.id, app.icon);
  const { loop } = theme;
  // Wide enough to reach the floor of the window, which is 77 units down.
  const phoneWidth = loop ? Math.max(45, (78 * loop.size[0]) / loop.size[1]) : 45;
  const [heroShot, ...moreShots] = app.screenshots;

  return (
    <div lang={locale} style={{ color: theme.ink }}>
      <section className="evening">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link href={localeHref("/apps", locale)} className="py-2.5 font-semibold underline underline-offset-4">{labels.allApps}</Link>
            <LocaleSwitch path={`/apps/${app.id}`} locale={locale} />
          </div>
          <div className="grid gap-10 pt-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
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
                {storeBadges ?? <span className="rounded-[1.25rem] bg-white px-5 py-3.5 text-lg font-semibold text-ink">{labels.comingToPlay}</span>}
                <a href="#try" className="py-2 text-lg font-semibold underline underline-offset-4">{labels.howItWorks}</a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold sm:grid sm:grid-cols-2 sm:gap-x-8 sm:text-base">
                {pitch.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2.5">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true"><path d="M4 13L10 19L20 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
            <Shopfront shop={shop} name={appWords(app.id, locale).shortName || app.name} locale={locale} className="shop-big w-full max-w-[560px] justify-self-center self-end">
              {shop.stand?.map(({ src, style }) => (
                <Image key={src} src={inLocale(src, locale)} alt="" width={300} height={300} sizes="180px" unoptimized={src.endsWith(".svg")} className="absolute h-auto" style={style} />
              ))}
              <div className="absolute left-1/2 top-[5cqw] -translate-x-1/2" style={{ width: `${phoneWidth}cqw` }}>
                {loop ? (
                  <ScreenLoop
                    size={loop.size}
                    frames={loop.frames.map(({ alt, tap }, index) => ({ src: `${inLocale(loop.folder, locale)}/loop-${index + 1}.webp`, alt: alt[locale], tap }))}
                  />
                ) : heroShot ? (
                  <Image src={heroShot} alt={app.screenshotAlts?.[0] ?? app.name} width={800} height={1422} priority sizes="300px" className="rounded-t-3xl" />
                ) : null}
              </div>
            </Shopfront>
          </div>
        </div>
        <div className="street-road">
          <div className="shell flex justify-end py-3.5">{loop ? <MotionButton pause={labels.pause} play={labels.play} /> : null}</div>
        </div>
      </section>

      <HowItWorks id={app.id} locale={locale} title={labels.howItWorks} hint={pitch.tryIt} phoneLabel={labels.howItWorks} steps={theme.steps[locale]} bg={theme.bg} fg={theme.fg} />

      <section style={{ background: theme.ink, color: "#fff" }} className="overflow-hidden">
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

      {app.previewVideo ? (
        <section className="shell pt-20 lg:pt-28">
          <h2 className="display-md mb-10">{labels.preview}</h2>
          <YouTubeLite videoId={app.previewVideo.youtubeId} title={app.previewVideo.title} poster={app.previewVideo.poster} posterAlt={app.previewVideo.posterAlt} />
        </section>
      ) : null}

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
        <h2 className="mt-20 font-display text-[2rem] font-extrabold tracking-tight">{labels.features}</h2>
        <ul className="mt-5 grid gap-x-20 md:grid-cols-2">
          {app.features.map((feature) => <li key={feature} className="border-t border-current/25 py-3.5 text-lg">{feature}</li>)}
        </ul>
      </section>

      <section id="faq" className="bg-ground">
        <div className="shell section-y">
          <h2 className="display-md">{labels.questions}</h2>
          <div className="mt-12 grid gap-14">
            {pitch.questions.map(({ title, known, more }) => (
              <div key={title} className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
                <p className="font-display text-[1.75rem] font-extrabold tracking-tight">{title}</p>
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
            <li className="py-2">{labels.status}</li>
          </ul>
        </div>
      </section>

      {storeBadges ? (
        <section style={{ background: theme.bg, color: theme.fg }}>
          <div className="shell flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between lg:py-20">
            <h2 className="display-md">{labels.getIt}</h2>
            {storeBadges}
          </div>
        </section>
      ) : null}
    </div>
  );
}
