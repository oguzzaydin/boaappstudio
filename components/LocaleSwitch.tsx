import Link from "next/link";
import type { LegalLocale } from "@/data/rollbye-legal";
import { localeHref } from "@/data/rollbye-legal";

type LocaleSwitchProps = {
  path: string;
  locale: LegalLocale;
};

const languages = [
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" },
] as const;

export default function LocaleSwitch({ path, locale }: LocaleSwitchProps) {
  return (
    <nav className="flex gap-1 font-semibold" aria-label={locale === "tr" ? "Dil" : "Language"}>
      {languages.map(({ code, label }) => (
        <Link
          key={code}
          href={localeHref(path, code)}
          hrefLang={code}
          lang={code}
          aria-current={locale === code ? "page" : undefined}
          className={`rounded-xl px-3 py-2.5 ${
            locale === code ? "ring-2 ring-inset ring-current" : "hover:underline hover:underline-offset-4"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
