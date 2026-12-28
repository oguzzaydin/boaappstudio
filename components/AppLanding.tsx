import Image from "next/image";
import Link from "next/link";
import AppPitchPage from "@/components/AppPitchPage";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import LocaleSwitch from "@/components/LocaleSwitch";
import ScreenshotStrip from "@/components/ScreenshotStrip";
import StoreBadge from "@/components/StoreBadge";
import YouTubeLite from "@/components/YouTubeLite";
import { appPitch } from "@/data/app-pitch";
import { appTheme, hasLink, priceLine } from "@/data/app-themes";
import type { AppData } from "@/data/apps";
import type { LegalLocale } from "@/data/rollbye-legal";
import { localeHref } from "@/data/rollbye-legal";
import { appJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";

const landingCopy = {
    en: {
        home: "Home",
        apps: "Apps",
        allApps: "All apps",
        comingToPlay: "Coming to Google Play",
        comingToIphone: "Coming to iPhone",
        howItWorks: "How it works",
        preview: "Watch it",
        screenshots: "Screenshots",
        features: "What it does",
        price: "What it costs",
        priceDefault: (value: string) => `${value}.`,
        data: "Your data",
        dataDefault: "The privacy policy lists what this app processes and why.",
        privacyPolicy: "Privacy policy",
        terms: "Terms of use",
        deleteData: "Delete your data",
        support: "Support",
        version: (version: string, date: string) => `Version ${version}, updated ${date}`,
        questions: (name: string) => `Questions about ${name}`,
        askUs: "Not answered here? Write to us:",
        getIt: "Get it on your phone",
        pause: "Pause the animation",
        play: "Play the animation",
    },
    tr: {
        home: "Ana sayfa",
        apps: "Uygulamalar",
        allApps: "Tüm uygulamalar",
        comingToPlay: "Yakında Google Play’de",
        comingToIphone: "Yakında iPhone’da",
        howItWorks: "Nasıl çalışır?",
        preview: "İzle",
        screenshots: "Ekran görüntüleri",
        features: "Neler yapar?",
        price: "Ücreti ne?",
        priceDefault: (value: string) => `${value}.`,
        data: "Verilerin",
        dataDefault: "Gizlilik politikası, bu uygulamanın neyi neden işlediğini anlatır.",
        privacyPolicy: "Gizlilik politikası",
        terms: "Kullanım koşulları",
        deleteData: "Verilerini sil",
        support: "Destek",
        version: (version: string, date: string) => `Sürüm ${version}, güncelleme: ${date}`,
        questions: (name: string) => `${name} hakkında sorular`,
        askUs: "Yanıtı burada yok mu? Bize yaz:",
        getIt: "Telefonuna indir",
        pause: "Animasyonu durdur",
        play: "Animasyonu oynat",
    },
};

type AppLandingProps = {
    app: AppData;
    locale?: LegalLocale;
    showLocaleSwitch?: boolean;
};

export default function AppLanding({ app, locale = "en", showLocaleSwitch = false }: AppLandingProps) {
    const t = landingCopy[locale];
    const theme = appTheme(app.id);
    const { googlePlay, appStore } = app.storeLinks;
    const steps = theme.steps?.[locale];
    const softwareApp = appJsonLd(app, locale);
    const [heroShot, ...moreShots] = app.screenshots;
    const costs = [app.monetizationNote ?? t.priceDefault(priceLine(app.monetization)), app.adNote].filter(Boolean);
    const legalLinks = [
        { label: t.privacyPolicy, path: app.privacyPolicy },
        { label: t.terms, path: app.termsUrl ?? `/terms-of-service/${app.id}` },
        { label: t.deleteData, path: app.deleteDataUrl },
        { label: t.support, path: app.supportPageUrl },
    ].filter((link): link is { label: string; path: string } => Boolean(link.path));

    const storeBadges =
        hasLink(googlePlay) || hasLink(appStore) ? (
            <div className="flex flex-wrap gap-3">
                {hasLink(googlePlay) ? (
                    <StoreBadge store="googlePlay" href={googlePlay} appName={app.name} locale={locale} className="h-[3.75rem]" />
                ) : null}
                {hasLink(appStore) ? (
                    <StoreBadge store="appStore" href={appStore} appName={app.name} locale={locale} className="h-[3.75rem]" />
                ) : null}
            </div>
        ) : null;

    const status = `${[
        priceLine(app.monetization),
        hasLink(googlePlay) ? null : t.comingToPlay,
        appStore === "#" ? t.comingToIphone : null,
    ]
        .filter(Boolean)
        .join(". ")}.`;
    const questionsTitle = t.questions(theme.shortName && locale === "en" ? theme.shortName : app.name.split(":")[0]);
    const breadcrumb = breadcrumbJsonLd([
        { name: t.home, path: localeHref("/", locale) },
        { name: t.apps, path: localeHref("/apps", locale) },
        { name: app.name, path: localeHref(`/apps/${app.id}`, locale) },
    ]);

    const pitch = appPitch[app.id]?.[locale];
    if (pitch) {
        const questions = pitch.questions.flatMap(({ known, more }) => [...known.flatMap((index) => app.faqs?.[index] ?? []), ...more]);
        return (
            <>
                <AppPitchPage
                    app={app}
                    pitch={pitch}
                    locale={locale}
                    labels={{ ...t, status, version: t.version(app.version, app.lastUpdated), questions: questionsTitle }}
                    storeBadges={storeBadges}
                    legalLinks={legalLinks.map(({ label, path }) => ({ label, href: localeHref(path, locale) }))}
                />
                <JsonLd data={breadcrumb} />
                {softwareApp ? <JsonLd data={softwareApp} /> : null}
                <JsonLd data={faqPageJsonLd(questions)} />
            </>
        );
    }

    return (
        <div lang={locale} style={{ color: theme.ink }}>
            <section style={{ background: theme.bg, color: theme.fg }}>
                <div className="shell">
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                        <Link href={localeHref("/apps", locale)} className="py-2.5 font-semibold underline underline-offset-4">
                            {t.allApps}
                        </Link>
                        {showLocaleSwitch ? <LocaleSwitch path={`/apps/${app.id}`} locale={locale} /> : null}
                    </div>

                    <div className="grid gap-10 pt-6 md:grid-cols-2 md:gap-16">
                        <div className="flex flex-col items-start gap-5 self-center md:pb-20">
                            <Image
                                src={app.icon}
                                alt=""
                                width={112}
                                height={112}
                                priority
                                className="rounded-[23%]"
                                style={{ boxShadow: `0 0 0 4px ${theme.fg}2e` }}
                            />
                            <h1 className="display-lg">{app.name}</h1>
                            <p className="max-w-[40ch] text-xl leading-normal text-pretty lg:text-[1.4rem]">{app.description}</p>
                            {storeBadges}
                            <p className="font-semibold">{status}</p>
                        </div>

                        {heroShot ? (
                            <div className="mx-auto w-[84%] max-w-[400px] self-end overflow-hidden rounded-t-[2.25rem]">
                                <Image
                                    src={heroShot}
                                    alt={app.screenshotAlts?.[0] ?? app.name}
                                    width={800}
                                    height={1422}
                                    priority
                                    sizes="(min-width: 768px) 400px, 84vw"
                                    className="block aspect-[1/1.7] w-full object-cover object-top"
                                />
                            </div>
                        ) : null}
                    </div>
                </div>
            </section>

            {steps ? (
                <section className="shell section-y">
                    <h2 className="display-md mb-10 lg:mb-12">{t.howItWorks}</h2>
                    <ol className="grid gap-8 md:grid-cols-3">
                        {steps.map((step) => (
                            <li key={step.title} className="border-t-2 border-current pt-5">
                                <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-tight">{step.title}</h3>
                                <p className="mt-2 text-lg leading-relaxed text-pretty">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            ) : null}

            {app.previewVideo ? (
                <section className="shell pb-20 lg:pb-28">
                    <h2 className="display-md mb-10">{t.preview}</h2>
                    <YouTubeLite
                        videoId={app.previewVideo.youtubeId}
                        title={app.previewVideo.title}
                        poster={app.previewVideo.poster}
                        posterAlt={app.previewVideo.posterAlt}
                    />
                </section>
            ) : null}

            {moreShots.length > 0 ? (
                <section className="py-16 lg:py-24" style={{ background: theme.band }}>
                    <h2 className="sr-only">{t.screenshots}</h2>
                    <ScreenshotStrip
                        screenshots={moreShots}
                        alts={app.screenshotAlts?.slice(1)}
                        appName={app.name}
                        offset={1}
                        label={t.screenshots}
                    />
                </section>
            ) : null}

            <section className="shell section-y grid gap-12 md:grid-cols-2 md:gap-20">
                <h2 className="display-md">{t.features}</h2>
                <ul>
                    {app.features.map((feature) => (
                        <li key={feature} className="border-t-2 border-current py-4 text-lg leading-normal">
                            {feature}
                        </li>
                    ))}
                </ul>
            </section>

            <section style={{ background: theme.bg, color: theme.fg }}>
                <div className="shell section-y grid gap-14 md:grid-cols-2 md:gap-20">
                    <div>
                        <h2 className="display-md">{t.price}</h2>
                        {costs.map((text) => (
                            <p key={text} className="mt-5 max-w-[48ch] text-lg leading-relaxed">
                                {text}
                            </p>
                        ))}
                    </div>
                    <div>
                        <h2 className="display-md">{t.data}</h2>
                        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{app.dataUsageNote ?? t.dataDefault}</p>
                        <ul className="mt-8 flex flex-wrap gap-3">
                            {legalLinks.map(({ label, path }) => (
                                <li key={path}>
                                    <Link
                                        href={localeHref(path, locale)}
                                        className="inline-block rounded-2xl px-5 py-3 font-semibold ring-2 ring-inset ring-current hover:underline hover:underline-offset-4"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-7">{t.version(app.version, app.lastUpdated)}</p>
                    </div>
                </div>
            </section>

            {app.faqs && app.faqs.length > 0 ? (
                <section id="faq" className="shell section-y grid items-start gap-12 md:grid-cols-2 md:gap-20">
                    <div>
                        <h2 className="display-md">{questionsTitle}</h2>
                        <p className="mt-6 text-lg leading-relaxed">
                            {t.askUs}{" "}
                            <a
                                href={`mailto:support@boaappstudio.com?subject=${encodeURIComponent(`Support Request for ${app.name}`)}`}
                                className="font-semibold underline underline-offset-4"
                            >
                                support@boaappstudio.com
                            </a>
                        </p>
                    </div>
                    <FAQ items={app.faqs} />
                </section>
            ) : null}

            {storeBadges ? (
                <section style={{ background: theme.bg, color: theme.fg }}>
                    <div className="shell flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between lg:py-20">
                        <h2 className="display-md">{t.getIt}</h2>
                        {storeBadges}
                    </div>
                </section>
            ) : null}

            <JsonLd data={breadcrumb} />
            {softwareApp ? <JsonLd data={softwareApp} /> : null}
            {app.faqs && app.faqs.length > 0 ? <JsonLd data={faqPageJsonLd(app.faqs)} /> : null}
        </div>
    );
}
