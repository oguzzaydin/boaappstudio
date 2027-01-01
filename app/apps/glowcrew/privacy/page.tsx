import AppLegalArticle from "@/components/AppLegalArticle";
import { glowcrewDocs, glowcrewLegalLinks, glowcrewLegalPaths } from "@/data/glowcrew-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "What Glowcrew keeps on your phone, what statistics, crash reports and purchases send, and how to turn it off.",
  tr: "Glowcrew telefonunuzda neyi tutar, istatistik, çökme raporu ve satın almalar neyi gönderir, nasıl kapatılır.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: glowcrewDocs.privacy[locale].title, description: description[locale], path: glowcrewLegalPaths.privacy, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "glowcrew", name: "Glowcrew" }}
      locale={locale}
      path={glowcrewLegalPaths.privacy}
      doc={glowcrewDocs.privacy[locale]}
      breadcrumbName={ui[locale].privacy}
      links={glowcrewLegalLinks[locale]}
      backLabel={locale === "tr" ? "Glowcrew sayfasına dön" : "Back to Glowcrew"}
    />
  );
}
