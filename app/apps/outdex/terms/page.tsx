import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppTermsOfService from "@/components/AppTermsOfService";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import {
    OUTDEX_APP_ID,
    outdexLastUpdated,
    outdexLegalPaths,
    outdexTermsPrivacyNote,
    outdexTermsSections,
} from "@/data/outdex-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Terms of Use: Outdex: App Blocker Quests",
        description:
            "Terms of use for Outdex: what the lock can do, doing quests safely, the free version, and optional Outdex Plus.",
    },
    tr: {
        title: "Kullanım Koşulları: Outdex: App Blocker Quests",
        description:
            "Outdex kullanım koşulları: kilidin yapabildikleri, güvenli görevler, ücretsiz sürüm ve isteğe bağlı Outdex Plus.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: outdexLegalPaths.terms,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === OUTDEX_APP_ID);
    if (!base) {
        notFound();
    }
    const app = applyAppLocale(base, locale);
    return (
        <AppTermsOfService
            app={app}
            canonicalPath={outdexLegalPaths.terms}
            locale={locale}
            showLocaleSwitch
            lastUpdated={outdexLastUpdated[locale]}
            privacyNote={outdexTermsPrivacyNote[locale]}
            extraSections={outdexTermsSections[locale]}
            privacyHref={localeHref(outdexLegalPaths.privacy, locale)}
        />
    );
}
