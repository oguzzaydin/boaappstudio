import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppTermsOfService from "@/components/AppTermsOfService";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import {
    KASETRO_APP_ID,
    kasetroLastUpdated,
    kasetroLegalPaths,
    kasetroTermsPrivacyNote,
    kasetroTermsSections,
} from "@/data/kasetro-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Terms of Use: Kasetro",
        description:
            "Terms of use for Kasetro: what the lock can do, doing quests safely, the free version, and optional Kasetro Plus.",
    },
    tr: {
        title: "Kullanım Koşulları: Kasetro",
        description:
            "Kasetro kullanım koşulları: kilidin yapabildikleri, güvenli görevler, ücretsiz sürüm ve isteğe bağlı Kasetro Plus.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: kasetroLegalPaths.terms,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === KASETRO_APP_ID);
    if (!base) {
        notFound();
    }
    const app = applyAppLocale(base, locale);
    return (
        <AppTermsOfService
            app={app}
            canonicalPath={kasetroLegalPaths.terms}
            locale={locale}
            showLocaleSwitch
            lastUpdated={kasetroLastUpdated[locale]}
            privacyNote={kasetroTermsPrivacyNote[locale]}
            extraSections={kasetroTermsSections[locale]}
            privacyHref={localeHref(kasetroLegalPaths.privacy, locale)}
        />
    );
}
