import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppTermsOfService from "@/components/AppTermsOfService";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import {
    CENGEL_APP_ID,
    cengelLastUpdated,
    cengelLegalPaths,
    cengelTermsPrivacyNote,
    cengelTermsSections,
} from "@/data/cengel-bulmaca-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Terms of Use — Çengel Bulmaca: Günlük Kelime",
        description:
            "Terms of use for Çengel Bulmaca: Günlük Kelime: free play with optional rewarded hint ads, the optional Pro yearly subscription or lifetime unlock sold by the App Store or Google Play, and Apple’s EULA for iOS.",
    },
    tr: {
        title: "Kullanım Koşulları — Çengel Bulmaca: Günlük Kelime",
        description:
            "Çengel Bulmaca: Günlük Kelime kullanım koşulları: isteğe bağlı ödüllü ipucu reklamlarıyla ücretsiz oyun, App Store veya Google Play üzerinden satılan isteğe bağlı Pro yıllık abonelik veya ömür boyu açma ve iOS için Apple EULA.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: cengelLegalPaths.terms,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === CENGEL_APP_ID);
    if (!base) {
        notFound();
    }
    const app = applyAppLocale(base, locale);
    return (
        <AppTermsOfService
            app={app}
            canonicalPath={cengelLegalPaths.terms}
            locale={locale}
            showLocaleSwitch
            lastUpdated={cengelLastUpdated[locale]}
            privacyNote={cengelTermsPrivacyNote[locale]}
            extraSections={cengelTermsSections[locale]}
            privacyHref={localeHref(cengelLegalPaths.privacy, locale)}
        />
    );
}
