import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppLegalArticle from "@/components/AppLegalArticle";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import {
    DOZELUMP_APP_ID,
    dozelumpDeleteDataDocs,
    dozelumpLegalLinks,
    dozelumpLegalPaths,
    dozelumpUi,
} from "@/data/lumpalarm-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const doc = dozelumpDeleteDataDocs[locale];
    return pageMetadata({
        title: doc.title,
        description: doc.summary,
        path: dozelumpLegalPaths.deleteData,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === DOZELUMP_APP_ID);
    if (!base) {
        notFound();
    }
    return (
        <AppLegalArticle
            app={applyAppLocale(base, locale)}
            locale={locale}
            path={dozelumpLegalPaths.deleteData}
            doc={dozelumpDeleteDataDocs[locale]}
            breadcrumbName={ui[locale].deleteData}
            links={dozelumpLegalLinks(locale)}
            backLabel={dozelumpUi[locale].backToApp}
        />
    );
}
