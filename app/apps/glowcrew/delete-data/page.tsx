import AppLegalArticle from "@/components/AppLegalArticle";
import { glowcrewDocs, glowcrewLegalLinks, glowcrewLegalPaths } from "@/data/glowcrew-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "How to delete your Glowcrew progress from your phone, and how to ask for the other records to be deleted.",
  tr: "Glowcrew ilerlemenizi telefonunuzdan nasıl silersiniz ve diğer kayıtların silinmesini nasıl istersiniz.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: glowcrewDocs.deleteData[locale].title, description: description[locale], path: glowcrewLegalPaths.deleteData, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "glowcrew", name: "Glowcrew" }}
      locale={locale}
      path={glowcrewLegalPaths.deleteData}
      doc={glowcrewDocs.deleteData[locale]}
      breadcrumbName={ui[locale].deleteData}
      links={glowcrewLegalLinks[locale]}
      backLabel={locale === "tr" ? "Glowcrew sayfasına dön" : "Back to Glowcrew"}
    />
  );
}
