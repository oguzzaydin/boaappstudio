import Link from "next/link";
import LocaleText, { LocaleLink } from "@/components/LocaleText";
import { appTheme } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { socialProfiles } from "@/lib/seo";

/** `both`: the page exists in English and Turkish. */
type FooterLink = { label: string; tr?: string; href: string; both?: boolean };

function Column({ title, tr, links }: { title: string; tr: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold text-boa-light"><LocaleText en={title} tr={tr} /></h2>
      <ul>
        {links.map(({ label, tr: turkish = label, href, both }) => {
          const text = <LocaleText en={label} tr={turkish} />;
          const className = "inline-block py-1.5 hover:underline hover:underline-offset-4";
          return (
            <li key={label}>
              {both ? (
                <LocaleLink href={href} className={className}>{text}</LocaleLink>
              ) : href.startsWith("/") ? (
                <Link href={href} className={className}>{text}</Link>
              ) : (
                <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener noreferrer" } : {})} className={className}>{text}</a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  const appLinks = apps.map((app) => ({ label: appTheme(app.id).shortName || app.name, tr: appTheme(app.id).tr.shortName || app.name, href: `/apps/${app.id}`, both: true }));
  const half = Math.ceil(appLinks.length / 2);

  return (
    <footer className="bg-ink text-white">
      <div className="shell pb-10 pt-22">
        <div className="grid items-end gap-10 md:grid-cols-2">
          <p className="display-md text-boa-light"><LocaleText en="Something wrong? Write to us." tr="Bir sorun mu var? Bize yaz." /></p>
          <div className="flex flex-col items-start gap-3.5">
            <a
              href="mailto:support@boaappstudio.com"
              className="rounded-[1.25rem] bg-sun px-6 py-4 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:text-xl"
            >
              support@boaappstudio.com
            </a>
            <span className="text-[17px]"><LocaleText en="We reply within 24 to 48 hours." tr="24 ile 48 saat içinde yanıt veririz." /></span>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-20 grid grid-cols-2 gap-9 md:grid-cols-4">
          <Column title="Apps" tr="Uygulamalar" links={appLinks.slice(0, half)} />
          <Column title="More apps" tr="Diğerleri" links={[...appLinks.slice(half), { label: "All apps", tr: "Tüm uygulamalar", href: "/apps", both: true }]} />
          <Column
            title="Studio" tr="Stüdyo"
            links={[
              { label: "Support", tr: "Destek", href: "/support", both: true },
              { label: "Contact", tr: "İletişim", href: "mailto:support@boaappstudio.com" },
              { label: "Privacy policy", tr: "Gizlilik politikası", href: "/privacy-policy" },
              { label: "Terms of service", tr: "Kullanım koşulları", href: "/terms-of-service" },
              { label: "Cookie policy", tr: "Çerez politikası", href: "/cookie-policy" },
            ]}
          />
          <Column title="Follow" tr="Takip et" links={socialProfiles.map(({ name, href }) => ({ label: name, href }))} />
        </nav>

        <p className="mt-16 text-[15px] text-[#c3cbe0]">© {new Date().getFullYear()} Boa Apps Studio. <LocaleText en="All rights reserved." tr="Tüm hakları saklıdır." /></p>
      </div>
    </footer>
  );
}
