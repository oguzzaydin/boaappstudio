import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppPrivacyPolicy from "@/components/AppPrivacyPolicy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale } from "@/data/rollbye-legal";
import {
    CENGEL_APP_ID,
    cengelLegalPaths,
    cengelPrivacySections,
} from "@/data/cengel-bulmaca-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Privacy Policy — Çengel Bulmaca: Günlük Kelime",
        description:
            "How Çengel Bulmaca: Günlük Kelime handles data: no account, game progress stored on your device, rewarded Google AdMob hint ads with UMP consent, and optional Pro purchases via the App Store or Google Play and RevenueCat.",
    },
    tr: {
        title: "Gizlilik Politikası — Çengel Bulmaca: Günlük Kelime",
        description:
            "Çengel Bulmaca: Günlük Kelime verileri nasıl işler: hesap yok, oyun ilerlemesi cihazda saklanır, UMP onaylı ödüllü Google AdMob ipucu reklamları ve App Store veya Google Play ile RevenueCat üzerinden isteğe bağlı Pro satın almaları.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: cengelLegalPaths.privacy,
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
        <AppPrivacyPolicy
            app={app}
            canonicalPath={cengelLegalPaths.privacy}
            locale={locale}
            showLocaleSwitch
            extraSections={cengelPrivacySections[locale]}
        />
    );
}
