import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Gabarito, Onest } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin", "latin-ext"],
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
});

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { appPitch } from "@/data/app-pitch";
import { apps } from "@/data/apps";
import { appThemes } from "@/data/app-themes";
import { SITE_NAME, STUDIO_DESCRIPTION, TWITTER_SITE } from "@/lib/seo";

const navColors = Object.fromEntries(Object.entries(appThemes).map(([id, { bg, fg }]) => [id, appPitch[id] ? { bg: "#0d2238", fg: "#fff" } : { bg, fg }]));

// The [slug] pages of other apps are in English only. Ciltara has legal pages, but no app page yet.
const bilingual = apps.filter(({ privacyPolicy }) => privacyPolicy.startsWith("/apps/")).map(({ id }) => id).concat("ciltara");

export const viewport: Viewport = {
  themeColor: "#0d2238",
};

// Titles, canonicals and social images are set per page with pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL("https://boaappstudio.com"),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: STUDIO_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  twitter: {
    card: "summary_large_image",
    site: TWITTER_SITE,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${gabarito.variable} ${onest.variable} flex min-h-screen flex-col font-sans`}
      >
        <Navbar colors={navColors} bilingual={bilingual} />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
