import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppTermsOfService from "@/components/AppTermsOfService";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import {
    SY_APP_ID,
    syLastUpdated,
    syLegalPaths,
    syTermsPrivacyNote,
    syTermsSections,
} from "@/data/sanayuruyorum-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Terms of Use — Walking to You",
        description:
            "Terms of use for Walking to You: your letters and links, optional rewarded ads, the auto-renewing Plus subscription, and Apple’s EULA for iOS.",
    },
    tr: {
        title: "Kullanım Koşulları — Sana Yürüyorum",
        description:
            "Sana Yürüyorum kullanım koşulları: mektuplarınız ve linkler, isteğe bağlı ödüllü reklamlar, otomatik yenilenen Plus aboneliği ve iOS için Apple EULA.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: syLegalPaths.terms,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === SY_APP_ID);
    if (!base) {
        notFound();
    }
    const app = applyAppLocale(base, locale);
    return (
        <AppTermsOfService
            app={app}
            canonicalPath={syLegalPaths.terms}
            locale={locale}
            showLocaleSwitch
            lastUpdated={syLastUpdated[locale]}
            privacyNote={syTermsPrivacyNote[locale]}
            extraSections={syTermsSections[locale]}
            privacyHref={localeHref(syLegalPaths.privacy, locale)}
        />
    );
}
