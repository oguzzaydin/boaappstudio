import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppPrivacyPolicy from "@/components/AppPrivacyPolicy";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale } from "@/data/rollbye-legal";
import {
    KASETRO_APP_ID,
    kasetroLegalPaths,
    kasetroPrivacySections,
} from "@/data/kasetro-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

const meta = {
    en: {
        title: "Privacy Policy: Kasetro",
        description:
            "How Kasetro handles data: no account, what stays only on your phone, notification and calendar access, usage statistics and crash reports only if you say yes, ads you choose to watch, and the optional Kasetro Pack.",
    },
    tr: {
        title: "Gizlilik Politikası: Kasetro",
        description:
            "Kasetro verileri nasıl işler: hesap yok, yalnızca telefonda kalanlar, bildirim ve takvim izni, yalnızca evet dersen kullanım sayıları ve çökme raporları, kendi seçtiğin reklamlar ve isteğe bağlı Kasetro Paketi.",
    },
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    return pageMetadata({
        title: meta[locale].title,
        description: meta[locale].description,
        path: kasetroLegalPaths.privacy,
        locale,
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
        <AppPrivacyPolicy
            app={app}
            canonicalPath={kasetroLegalPaths.privacy}
            locale={locale}
            extraSections={kasetroPrivacySections[locale]}
        />
    );
}
