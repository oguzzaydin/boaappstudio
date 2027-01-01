import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import type { AppData } from "@/data/apps";
import type { LegalBlock, LegalDoc, LegalLocale } from "@/data/rollbye-legal";
import { localeHref, rollbyeLegalPaths, ui } from "@/data/rollbye-legal";
import { breadcrumbJsonLd } from "@/lib/seo";

type AppLegalArticleProps = {
    app: Pick<AppData, "id" | "name">;
    locale: LegalLocale;
    path: string;
    doc: LegalDoc;
    breadcrumbName: string;
    /** Related legal pages for this app. Defaults to the Rollbye set. */
    links?: { href: string; label: string }[];
    /** Label for the back link. Defaults to the Rollbye label. */
    backLabel?: string;
};

function slugify(heading: string) {
    return heading
        .toLowerCase()
        .replace(/[’']/g, "")
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

function Marked({ text }: { text: string }) {
    return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:[^)]+\)|support@boaappstudio\.com)/).map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/);
        if (link) return <a key={index} href={link[2]} className="font-semibold text-boa underline underline-offset-4">{link[1]}</a>;
        if (part.startsWith("**")) return <strong key={index} className="text-ink">{part.slice(2, -2)}</strong>;
        if (part.startsWith("`")) return <span key={index} className="break-words font-semibold">{part.slice(1, -1)}</span>;
        if (part.includes("@")) return <a key={index} href={`mailto:${part}`} className="font-semibold text-boa underline underline-offset-4">{part}</a>;
        return part;
    });
}

function Section({ block }: { block: LegalBlock }) {
    return (
        <section id={slugify(block.heading)} className="scroll-mt-24">
            <h2 className="font-display text-3xl font-bold tracking-tight mb-4">{block.heading}</h2>
            {block.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-ink/85 leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                </p>
            ))}
            {block.bullets && block.bullets.length > 0 ? (
                <ul className="space-y-3 mb-2">
                    {block.bullets.map((item) => (
                        <li key={item} className="flex items-start text-ink/85 leading-relaxed">
                            <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-boa" />
                            {item}
                        </li>
                    ))}
                </ul>
            ) : null}
            {block.body?.map((part, index) =>
                Array.isArray(part) ? (
                    <ul key={index} className="space-y-3 mb-4 last:mb-0">
                        {part.map((item) => (
                            <li key={item} className="flex items-start text-ink/85 leading-relaxed">
                                <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-boa" />
                                <span className="min-w-0"><Marked text={item} /></span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p key={index} className="text-ink/85 leading-relaxed mb-4 last:mb-0"><Marked text={part} /></p>
                )
            )}
        </section>
    );
}

export default function AppLegalArticle({
    app,
    locale,
    path,
    doc,
    breadcrumbName,
    links,
    backLabel,
}: AppLegalArticleProps) {
    const labels = ui[locale];
    const related = (
        links ?? [
            { href: rollbyeLegalPaths.privacy, label: labels.privacy },
            { href: rollbyeLegalPaths.terms, label: labels.terms },
            { href: rollbyeLegalPaths.deleteData, label: labels.deleteData },
            { href: rollbyeLegalPaths.support, label: labels.support },
        ]
    ).filter((item) => item.href !== path);

    return (
        <div lang={locale} className="bg-white pb-24">
            <JsonLd
                data={breadcrumbJsonLd([
                    { name: "Home", path: "/" },
                    { name: app.name, path: `/apps/${app.id}` },
                    { name: breadcrumbName, path },
                ])}
            />
            <div className="border-b-2 border-ink/10">
                <div className="shell py-4 flex items-center justify-between gap-4">
                    <Link
                        href={localeHref(`/apps/${app.id}`, locale)}
                        className="inline-flex items-center text-sm font-semibold text-ink/75 hover:underline hover:underline-offset-4"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4 shrink-0" /> {backLabel ?? labels.backToApp}
                    </Link>
                </div>
            </div>

            <div className="shell py-12">
                <div className="mb-12">
                    <h1 className="display-md mb-4">{doc.title}</h1>
                    <p className="text-lg text-ink/85 max-w-3xl leading-relaxed">{doc.summary}</p>
                    <div className="mt-4 flex items-center text-sm text-ink/75">
                        <span className="inline-block w-4 h-[1px] bg-ink mr-2"></span>
                        {doc.updatedLabel}
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="hidden lg:block lg:col-span-3">
                        <div className="sticky top-12 space-y-8">
                            <div>
                                <h3 className="font-display text-lg font-bold mb-4 ml-3">
                                    {labels.relatedPages === "Related pages" ? "Contents" : "İçindekiler"}
                                </h3>
                                <nav className="space-y-1">
                                    {doc.sections.map((block) => (
                                        <a
                                            key={block.heading}
                                            href={`#${slugify(block.heading)}`}
                                            className="block px-3 py-2 text-sm font-medium text-ink/85 hover:bg-ground rounded-lg transition-colors"
                                        >
                                            {block.heading}
                                        </a>
                                    ))}
                                </nav>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-bold mb-4 ml-3">
                                    {labels.relatedPages}
                                </h3>
                                <nav className="space-y-1">
                                    {related.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={localeHref(item.href, locale)}
                                            className="block px-3 py-2 text-sm font-medium text-ink/85 hover:bg-ground rounded-lg transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-9 space-y-16">
                        {doc.sections.map((block) => (
                            <Section key={block.heading} block={block} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
