"use client";

import { usePathname } from "next/navigation";
import LocaleText, { LocaleLink } from "@/components/LocaleText";
import BoaMark from "@/components/BoaMark";
import LanguageMenu from "@/components/LanguageMenu";

/** Top of the sky on the home, apps and support pages, and on the app pages with a shop, see .evening in globals.css. */
const EVENING = { bg: "#0d2238", fg: "#fff" };

type NavbarProps = {
  /** Background and text colour of each app page, by app id. */
  colors: Record<string, { bg: string; fg: string }>;
  /** Apps whose pages exist in English and Turkish. */
  bilingual: string[];
};

export default function Navbar({ colors, bilingual }: NavbarProps) {
  const [section, id] = usePathname().split("/").filter(Boolean);
  const onStreet = !id && [undefined, "apps", "support"].includes(section);
  const color = onStreet ? EVENING : (section === "apps" && colors[id]) || { bg: "var(--color-ground)", fg: "var(--color-ink)" };

  return (
    <header className="transition-colors duration-350" style={{ background: color.bg, color: color.fg }}>
      <div className="shell flex flex-wrap items-center gap-x-2 py-4 sm:gap-x-8">
        <LocaleLink href="/" className="mr-auto flex items-center gap-2.5 sm:gap-3">
          <BoaMark className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
          <span className="font-display text-lg max-sm:w-min max-sm:min-w-[4.9rem] font-extrabold leading-none tracking-tight sm:text-[1.4rem]">Boa Apps Studio</span>
        </LocaleLink>
        <nav aria-label="Main" className="flex items-center gap-7 font-semibold max-sm:order-last max-sm:w-full max-sm:pt-1.5 sm:gap-8">
          <LocaleLink href="/apps" className="py-3 hover:underline hover:underline-offset-4"><LocaleText en="Apps" tr="Uygulamalar" /></LocaleLink>
          <LocaleLink href="/support" className="py-3 hover:underline hover:underline-offset-4"><LocaleText en="Support" tr="Destek" /></LocaleLink>
        </nav>
        {onStreet || (section === "apps" && bilingual.includes(id)) ? <LanguageMenu /> : null}
      </div>
    </header>
  );
}
