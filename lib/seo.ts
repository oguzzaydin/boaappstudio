import type { Metadata } from "next";
import { hasLink } from "@/data/app-themes";
import type { AppData } from "@/data/apps";
import { localeHref, type LegalLocale } from "@/data/rollbye-legal";

export const SITE_URL = "https://boaappstudio.com";
export const SITE_NAME = "Boa Apps Studio";
export const TWITTER_SITE = "@boaappstudio";
export const CONTACT_EMAIL = "support@boaappstudio.com";
export const OG_IMAGE = "/og-image.jpg";
const OG_IMAGE_TR = "/og-image-tr.jpg";
export const CONTENT_UPDATED = "2026-12-28";

export const socialProfiles = [
  { name: "YouTube", href: "https://www.youtube.com/@boaappsstudio" },
  { name: "Instagram", href: "https://www.instagram.com/boaappstudio" },
  { name: "TikTok", href: "https://www.tiktok.com/@boaappstudio" },
  { name: "X", href: "https://x.com/boaappstudio" },
] as const;

export const sameAs = socialProfiles.map((profile) => profile.href);

export const STUDIO_DESCRIPTION =
  "Boa Apps Studio is a mobile app studio. It makes small Android apps, each with its own character: an alarm clock with a sleepy creature, letters you deliver on foot, and a home screen that looks like a cassette player.";

export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Search engines need every language version to list all versions, itself included. */
export function languageAlternates(path: string) {
  return {
    en: absoluteUrl(path),
    tr: `${SITE_URL}${localeHref(path, "tr")}`,
    "x-default": absoluteUrl(path),
  };
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** Set on pages that exist in English and Turkish: `path` and `path?lang=tr`. */
  locale?: LegalLocale;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  locale,
  image = locale === "tr" ? OG_IMAGE_TR : OG_IMAGE,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(locale ? localeHref(path, locale) : path);
  const socialTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(locale ? { languages: languageAlternates(path) } : {}),
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      ...(locale ? { alternateLocale: locale === "tr" ? "en_US" : "tr_TR" } : {}),
      url,
      title: socialTitle,
      description,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt ?? socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_SITE,
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description: STUDIO_DESCRIPTION,
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@boaappstudio.com",
      availableLanguage: ["English", "Turkish"],
    },
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    sameAs: [...sameAs],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqNode(items: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    ...faqNode(items),
  };
}

function absoluteAsset(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path}`;
}

/** The apps in order, for the home page and /apps. */
export function appListJsonLd(apps: AppData[]) {
  return {
    "@type": "ItemList",
    name: "Apps by Boa Apps Studio",
    numberOfItems: apps.length,
    itemListElement: apps.map((app, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: app.name,
      url: absoluteUrl(`/apps/${app.id}`),
    })),
  };
}

export function appJsonLd(app: AppData, locale: LegalLocale = "en") {
  const playUrl = app.storeLinks.googlePlay;
  if (!hasLink(playUrl) || !app.applicationCategory) {
    return null;
  }

  // Only Google Play is live, so iOS is not claimed until there is an App Store link.
  const onAppStore = hasLink(app.storeLinks.appStore);
  const isFree = /^(free|ücretsiz)/i.test(app.monetization);
  const path = `/apps/${app.id}`;

  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${absoluteUrl(path)}#app`,
    name: app.name,
    description: app.description,
    url: absoluteUrl(localeHref(path, locale)),
    inLanguage: locale,
    image: absoluteAsset(app.icon),
    operatingSystem: onAppStore ? "Android, iOS" : "Android",
    applicationCategory: app.applicationCategory,
    softwareVersion: app.version,
    featureList: app.features,
    ...(isFree
      ? {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }
      : {}),
    installUrl: playUrl,
    downloadUrl: playUrl,
    sameAs: [playUrl, ...(onAppStore ? [app.storeLinks.appStore] : [])],
    screenshot: app.screenshots.map(absoluteAsset),
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  };
}
