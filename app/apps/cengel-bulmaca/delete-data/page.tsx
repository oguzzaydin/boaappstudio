import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppLegalArticle from "@/components/AppLegalArticle";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import {
    CENGEL_APP_ID,
    cengelDeleteDataDocs,
    cengelLegalLinks,
    cengelLegalPaths,
    cengelUi,
} from "@/data/cengel-bulmaca-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const doc = cengelDeleteDataDocs[locale];
    return pageMetadata({
        title: doc.title,
        description: doc.summary,
        path: cengelLegalPaths.deleteData,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === CENGEL_APP_ID);
    if (!base) {
        notFound();
    }
    return (
        <AppLegalArticle
            app={applyAppLocale(base, locale)}
            locale={locale}
            path={cengelLegalPaths.deleteData}
            doc={cengelDeleteDataDocs[locale]}
            breadcrumbName={ui[locale].deleteData}
            links={cengelLegalLinks(locale)}
            backLabel={cengelUi[locale].backToApp}
        />
    );
}
