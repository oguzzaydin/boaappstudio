import AppLegalArticle from "@/components/AppLegalArticle";
import { ciltaraDocs, ciltaraLegalLinks, ciltaraLegalPaths } from "@/data/ciltara-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "How to delete your Ciltara data from your phone, and how to have the anonymous purchase record deleted.",
  tr: "Ciltara verilerinizi telefonunuzdan nasıl silersiniz, anonim satın alma kaydını nasıl sildirirsiniz.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: ciltaraDocs.deleteData[locale].title, description: description[locale], path: ciltaraLegalPaths.deleteData, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "ciltara", name: "Ciltara" }}
      locale={locale}
      path={ciltaraLegalPaths.deleteData}
      doc={ciltaraDocs.deleteData[locale]}
      breadcrumbName={ui[locale].deleteData}
      links={ciltaraLegalLinks[locale]}
      // Ciltara has no app page yet.
      backHref="/apps"
      backLabel={locale === "tr" ? "Tüm uygulamalar" : "All apps"}
    />
  );
}
