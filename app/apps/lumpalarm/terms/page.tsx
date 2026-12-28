import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppTermsOfService from "@/components/AppTermsOfService";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import {
    DOZELUMP_APP_ID,
    dozelumpLastUpdated,
    dozelumpLegalPaths,
    dozelumpTermsPrivacyNote,
    dozelumpTermsSections,
} from "@/data/lumpalarm-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Terms of Use: Dozelump",
        description:
            "Terms of use for Dozelump: what the alarm can do, waking up safely, the free version, and optional Dozelump Plus.",
    },
    tr: {
        title: "Kullanım Koşulları: Dozelump",
        description:
            "Dozelump kullanım koşulları: alarmın yapabildikleri, güvenle uyanma, ücretsiz sürüm ve isteğe bağlı Dozelump Plus.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: dozelumpLegalPaths.terms,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === DOZELUMP_APP_ID);
    if (!base) {
        notFound();
    }
    const app = applyAppLocale(base, locale);
    return (
        <AppTermsOfService
            app={app}
            canonicalPath={dozelumpLegalPaths.terms}
            locale={locale}
            showLocaleSwitch
            lastUpdated={dozelumpLastUpdated[locale]}
            privacyNote={dozelumpTermsPrivacyNote[locale]}
            extraSections={dozelumpTermsSections[locale]}
            privacyHref={localeHref(dozelumpLegalPaths.privacy, locale)}
        />
    );
}
