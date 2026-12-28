import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppPrivacyPolicy from "@/components/AppPrivacyPolicy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale } from "@/data/rollbye-legal";
import {
    SY_APP_ID,
    syLegalPaths,
    syPrivacySections,
} from "@/data/sanayuruyorum-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Privacy Policy — Walking to You",
        description:
            "How Walking to You handles data: no account, letters and steps stored on your phone, letter links, optional non-personalised Google AdMob ads, Firebase, and Plus purchases via RevenueCat.",
    },
    tr: {
        title: "Gizlilik Politikası — Sana Yürüyorum",
        description:
            "Sana Yürüyorum verileri nasıl işler: hesap yok, mektuplar ve adımlar telefonda saklanır, mektup linkleri, isteğe bağlı kişiselleştirilmemiş Google AdMob reklamları, Firebase ve RevenueCat ile Plus satın almaları.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: syLegalPaths.privacy,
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
        <AppPrivacyPolicy
            app={app}
            canonicalPath={syLegalPaths.privacy}
            locale={locale}
            showLocaleSwitch
            extraSections={syPrivacySections[locale]}
        />
    );
}
