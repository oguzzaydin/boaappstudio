import AppLegalArticle from "@/components/AppLegalArticle";
import { ciltaraDocs, ciltaraLegalLinks, ciltaraLegalPaths } from "@/data/ciltara-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "Terms of use for Ciltara: the free version, the one-time package, your books and backups.",
  tr: "Ciltara kullanım koşulları: bedava sürüm, bir kez ödenen paket, kitaplarınız ve yedeğiniz.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: ciltaraDocs.terms[locale].title, description: description[locale], path: ciltaraLegalPaths.terms, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "ciltara", name: "Ciltara" }}
      locale={locale}
      path={ciltaraLegalPaths.terms}
      doc={ciltaraDocs.terms[locale]}
      breadcrumbName={ui[locale].terms}
      links={ciltaraLegalLinks[locale]}
      // Ciltara has no app page yet.
      backHref="/apps"
      backLabel={locale === "tr" ? "Tüm uygulamalar" : "All apps"}
    />
  );
}
