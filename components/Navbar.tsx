"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LocaleText, { LocaleLink } from "@/components/LocaleText";
import BoaMark from "@/components/BoaMark";

/** Top of the sky on the home page and on the app pages with a shop, see .evening in globals.css. */
const EVENING = { bg: "#0d2238", fg: "#fff" };

type NavbarProps = {
  /** Background and text colour of each app page, by app id. */
  colors: Record<string, { bg: string; fg: string }>;
};

export default function Navbar({ colors }: NavbarProps) {
  const [section, id] = usePathname().split("/").filter(Boolean);
  const color = section
    ? (section === "apps" && id && colors[id]) || { bg: "var(--color-ground)", fg: "var(--color-ink)" }
    : EVENING;

  return (
    <header className="transition-colors duration-350" style={{ background: color.bg, color: color.fg }}>
      <div className="shell flex items-center justify-between gap-3 py-4">
        <LocaleLink href="/" className="flex items-center gap-2.5 sm:gap-3">
          <BoaMark className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
          <span className="font-display text-lg font-extrabold leading-none tracking-tight sm:text-[1.4rem]">Boa Apps Studio</span>
        </LocaleLink>
        <nav aria-label="Main" className="flex items-center gap-4 font-semibold sm:gap-8">
          <Link href="/apps" className="py-3 hover:underline hover:underline-offset-4"><LocaleText en="Apps" tr="Uygulamalar" /></Link>
          <Link href="/support" className="py-3 hover:underline hover:underline-offset-4"><LocaleText en="Support" tr="Destek" /></Link>
        </nav>
      </div>
    </header>
  );
}
