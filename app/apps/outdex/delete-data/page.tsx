import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppLegalArticle from "@/components/AppLegalArticle";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import {
    OUTDEX_APP_ID,
    outdexDeleteDataDocs,
    outdexLegalLinks,
    outdexLegalPaths,
    outdexUi,
} from "@/data/outdex-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const doc = outdexDeleteDataDocs[locale];
    return pageMetadata({
        title: doc.title,
        description: doc.summary,
        path: outdexLegalPaths.deleteData,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === OUTDEX_APP_ID);
    if (!base) {
        notFound();
    }
    return (
        <AppLegalArticle
            app={applyAppLocale(base, locale)}
            locale={locale}
            path={outdexLegalPaths.deleteData}
            doc={outdexDeleteDataDocs[locale]}
            breadcrumbName={ui[locale].deleteData}
            links={outdexLegalLinks(locale)}
            backLabel={outdexUi[locale].backToApp}
        />
    );
}
