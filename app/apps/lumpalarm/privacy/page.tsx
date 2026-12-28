import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppPrivacyPolicy from "@/components/AppPrivacyPolicy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale } from "@/data/rollbye-legal";
import {
    DOZELUMP_APP_ID,
    dozelumpLegalPaths,
    dozelumpPrivacySections,
} from "@/data/lumpalarm-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Privacy Policy: Dozelump",
        description:
            "How Dozelump handles data: no account, no ads, nothing recorded, usage statistics and crash reports only if you agree, and optional Plus purchases.",
    },
    tr: {
        title: "Gizlilik Politikası: Dozelump",
        description:
            "Dozelump verileri nasıl işler: hesap ve reklam yok, hiçbir şey kaydedilmez, istatistik ve çökme raporları yalnızca kabul ederseniz, isteğe bağlı Plus.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: dozelumpLegalPaths.privacy,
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
        <AppPrivacyPolicy
            app={app}
            canonicalPath={dozelumpLegalPaths.privacy}
            locale={locale}
            showLocaleSwitch
            extraSections={dozelumpPrivacySections[locale]}
        />
    );
}
