"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Text({ en, tr }: { en: string; tr: string }) {
  const turkish = useSearchParams().get("lang") === "tr";
  return turkish ? <span lang="tr">{tr}</span> : en;
}

/** For the header and the footer: Turkish on pages opened with ?lang=tr, English everywhere else. */
export default function LocaleText(props: { en: string; tr: string }) {
  return <Suspense fallback={props.en}><Text {...props} /></Suspense>;
}

type LocaleLinkProps = { href: string; className?: string; children: React.ReactNode };

function Localized({ href, ...props }: LocaleLinkProps) {
  const turkish = useSearchParams().get("lang") === "tr";
  const [path, hash] = href.split("#");
  return <Link href={turkish ? `${path}?lang=tr${hash ? `#${hash}` : ""}` : href} {...props} />;
}

/** Keeps ?lang=tr on links to pages that exist in both languages. */
export function LocaleLink(props: LocaleLinkProps) {
  return <Suspense fallback={<Link {...props} />}><Localized {...props} /></Suspense>;
}
