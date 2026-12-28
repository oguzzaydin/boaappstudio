import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppLegalArticle from "@/components/AppLegalArticle";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import {
    KASETRO_APP_ID,
    kasetroDeleteDataDocs,
    kasetroLegalLinks,
    kasetroLegalPaths,
    kasetroUi,
} from "@/data/kasetro-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const doc = kasetroDeleteDataDocs[locale];
    return pageMetadata({
        title: doc.title,
        description: doc.summary,
        path: kasetroLegalPaths.deleteData,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === KASETRO_APP_ID);
    if (!base) {
        notFound();
    }
    return (
        <AppLegalArticle
            app={applyAppLocale(base, locale)}
            locale={locale}
            path={kasetroLegalPaths.deleteData}
            doc={kasetroDeleteDataDocs[locale]}
            breadcrumbName={ui[locale].deleteData}
            links={kasetroLegalLinks(locale)}
            backLabel={kasetroUi[locale].backToApp}
        />
    );
}
