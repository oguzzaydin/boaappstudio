import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppPrivacyPolicy from "@/components/AppPrivacyPolicy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale } from "@/data/rollbye-legal";
import {
    OUTDEX_APP_ID,
    outdexLegalPaths,
    outdexPrivacySections,
} from "@/data/outdex-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Privacy Policy: Outdex: App Blocker Quests",
        description:
            "How Outdex handles data: no account, no ads, photos and app names stay on your phone, usage statistics you can turn off, and optional Plus purchases.",
    },
    tr: {
        title: "Gizlilik Politikası: Outdex: App Blocker Quests",
        description:
            "Outdex verileri nasıl işler: hesap ve reklam yok, fotoğraflar ve uygulama adları telefonda kalır, kapatılabilen kullanım istatistikleri ve isteğe bağlı Plus.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: outdexLegalPaths.privacy,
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
        <AppPrivacyPolicy
            app={app}
            canonicalPath={outdexLegalPaths.privacy}
            locale={locale}
            showLocaleSwitch
            extraSections={outdexPrivacySections[locale]}
        />
    );
}
