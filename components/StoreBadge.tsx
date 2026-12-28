import Image from "next/image";

const badges = {
  googlePlay: { src: "/badges/google-play.svg", en: "Get it on Google Play", tr: "Google Play'den indir" },
  appStore: { src: "/badges/app-store.svg", en: "Download on the App Store", tr: "App Store'dan indir" },
};

type StoreBadgeProps = {
  store: keyof typeof badges;
  href: string;
  appName: string;
  locale?: "en" | "tr";
  className?: string;
};

export default function StoreBadge({ store, href, appName, locale = "en", className = "h-12" }: StoreBadgeProps) {
  const badge = badges[store];
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block transition-transform hover:-translate-y-0.5">
      <Image src={badge.src} alt={`${appName}: ${badge[locale]}`} width={162} height={48} className={`w-auto ${className}`} />
    </a>
  );
}
