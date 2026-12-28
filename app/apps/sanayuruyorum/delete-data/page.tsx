import { apps } from "@/data/apps";
import { notFound } from "next/navigation";
import AppLegalArticle from "@/components/AppLegalArticle";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import {
    SY_APP_ID,
    syDeleteDataDocs,
    syLegalLinks,
    syLegalPaths,
    syUi,
} from "@/data/sanayuruyorum-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
    searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const doc = syDeleteDataDocs[locale];
    return pageMetadata({
        title: doc.title,
        description: doc.summary,
        path: syLegalPaths.deleteData,
        locale,
    });
}

export default async function Page({ searchParams }: PageProps) {
    const locale = parseLegalLocale((await searchParams).lang);
    const base = apps.find((app) => app.id === SY_APP_ID);
    if (!base) {
        notFound();
    }
    return (
        <AppLegalArticle
            app={applyAppLocale(base, locale)}
            locale={locale}
            path={syLegalPaths.deleteData}
            doc={syDeleteDataDocs[locale]}
            breadcrumbName={ui[locale].deleteData}
            links={syLegalLinks(locale)}
            backLabel={syUi[locale].backToApp}
        />
    );
}
