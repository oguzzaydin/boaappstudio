import Link from "next/link";
import { appTheme } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { socialProfiles } from "@/lib/seo";

type FooterLink = { label: string; href: string };

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold text-boa-light">{title}</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            {href.startsWith("/") ? (
              <Link href={href} className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                {label}
              </Link>
            ) : (
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "me noopener noreferrer" } : {})}
                className="inline-block py-1.5 hover:underline hover:underline-offset-4"
              >
                {label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const appLinks = apps.map((app) => ({ label: appTheme(app.id).shortName || app.name, href: `/apps/${app.id}` }));
  const half = Math.ceil(appLinks.length / 2);

  return (
    <footer className="bg-ink text-white">
      <div className="shell pb-10 pt-22">
        <div className="grid items-end gap-10 md:grid-cols-2">
          <p className="display-md text-boa-light">Something wrong? Write to us.</p>
          <div className="flex flex-col items-start gap-3.5">
            <a
              href="mailto:support@boaappstudio.com"
              className="rounded-[1.25rem] bg-sun px-6 py-4 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:text-xl"
            >
              support@boaappstudio.com
            </a>
            <span className="text-[17px]">We reply within 24 to 48 hours.</span>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-20 grid grid-cols-2 gap-9 md:grid-cols-4">
          <Column title="Apps" links={appLinks.slice(0, half)} />
          <Column title="More apps" links={[...appLinks.slice(half), { label: "All apps", href: "/apps" }]} />
          <Column
            title="Studio"
            links={[
              { label: "Support", href: "/support" },
              { label: "Contact", href: "mailto:support@boaappstudio.com" },
              { label: "Privacy policy", href: "/privacy-policy" },
              { label: "Terms of service", href: "/terms-of-service" },
              { label: "Cookie policy", href: "/cookie-policy" },
            ]}
          />
          <Column title="Follow" links={socialProfiles.map(({ name, href }) => ({ label: name, href }))} />
        </nav>

        <p className="mt-16 text-[15px] text-[#c3cbe0]">© {new Date().getFullYear()} Boa Apps Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
