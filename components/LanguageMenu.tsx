"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { localeHref, type LegalLocale } from "@/data/rollbye-legal";

/** Drawn, because Windows shows flag emoji as letters. */
const flags = {
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
  tr: (
    <>
      <path fill="#e30a17" d="M0 0h60v40H0z" />
      <circle cx="21" cy="20" r="10" fill="#fff" />
      <circle cx="23.5" cy="20" r="8" fill="#e30a17" />
      <path fill="#fff" d="M28.3 20l9-2.9-5.6 7.7v-9.6l5.6 7.7z" />
    </>
  ),
};

function Flag({ code }: { code: LegalLocale }) {
  return <svg viewBox="0 0 60 40" className="h-5 w-[1.875rem] shrink-0 rounded-[4px]" aria-hidden="true">{flags[code]}</svg>;
}

const languages = [
  { code: "tr", label: "Türkçe" },
  { code: "en", label: "English" },
] as const;

function Menu() {
  const path = usePathname();
  const locale: LegalLocale = useSearchParams().get("lang") === "tr" ? "tr" : "en";
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      const node = menu.current;
      if (!node?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        node.querySelector("summary")?.focus();
      } else if (node.contains(event.target as Node)) return;
      node.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={menu} className="group relative font-semibold">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-2xl px-2.5 ring-2 sm:gap-2.5 sm:px-3 ring-inset ring-current/40 hover:ring-current [&::-webkit-details-marker]:hidden">
        <span className="sr-only">{locale === "tr" ? "Dil:" : "Language:"}</span>
        <Flag code={locale} />
        <span lang={locale}>{locale === "tr" ? "Türkçe" : "English"}</span>
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true"><path d="M3 5.5L8 10.5L13 5.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </summary>
      <ul className="absolute right-0 top-full z-30 mt-2 w-48 rounded-2xl bg-white p-2 text-ink shadow-[0_12px_32px_#0a163059]">
        {languages.map(({ code, label }) => (
          <li key={code}>
            <Link
              href={localeHref(path, code)}
              hrefLang={code}
              lang={code}
              scroll={false}
              aria-current={code === locale ? "true" : undefined}
              onClick={() => { if (menu.current) menu.current.open = false; }}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 hover:bg-ground"
            >
              <Flag code={code} />
              {label}
              {code === locale ? <svg viewBox="0 0 24 24" className="ml-auto h-5 w-5" aria-hidden="true"><path d="M4 13L10 19L20 6" fill="none" stroke="#137a4b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Flag menu in the header, for pages that exist in English and Turkish. */
export default function LanguageMenu() {
  return <Suspense><Menu /></Suspense>;
}
