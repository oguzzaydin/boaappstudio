import AppLegalArticle from "@/components/AppLegalArticle";
import { ciltaraDocs, ciltaraLegalLinks, ciltaraLegalPaths } from "@/data/ciltara-legal";
import { parseLegalLocale, ui } from "@/data/rollbye-legal";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const description = {
  en: "How Ciltara handles data: shelf photos and books stay on your phone, no account, no ads, no tracking inside the app, and an optional one-time package.",
  tr: "Ciltara verileri nasıl işler: raf fotoğrafları ve kitaplar telefonda kalır, hesap, reklam ve uygulama içi kullanım takibi yoktur, paket isteğe bağlıdır.",
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return pageMetadata({ title: ciltaraDocs.privacy[locale].title, description: description[locale], path: ciltaraLegalPaths.privacy, locale });
}

export default async function Page({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  return (
    <AppLegalArticle
      app={{ id: "ciltara", name: "Ciltara" }}
      locale={locale}
      path={ciltaraLegalPaths.privacy}
      doc={ciltaraDocs.privacy[locale]}
      breadcrumbName={ui[locale].privacy}
      links={ciltaraLegalLinks[locale]}
      // Ciltara has no app page yet.
      backHref="/apps"
      backLabel={locale === "tr" ? "Tüm uygulamalar" : "All apps"}
    />
  );
}
