import AppLegalArticle from "@/components/AppLegalArticle";
import { glowcrewDocs, glowcrewLegalLinks, glowcrewLegalPaths } from "@/data/glowcrew-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "Terms of use for Glowcrew: the free game, optional purchases, restoring them, and your progress.",
  tr: "Glowcrew kullanım koşulları: ücretsiz oyun, isteğe bağlı satın almalar, geri yükleme ve ilerlemeniz.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: glowcrewDocs.terms[locale].title, description: description[locale], path: glowcrewLegalPaths.terms, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "glowcrew", name: "Glowcrew" }}
      locale={locale}
      path={glowcrewLegalPaths.terms}
      doc={glowcrewDocs.terms[locale]}
      breadcrumbName={ui[locale].terms}
      links={glowcrewLegalLinks[locale]}
      backLabel={locale === "tr" ? "Glowcrew sayfasına dön" : "Back to Glowcrew"}
    />
  );
}
