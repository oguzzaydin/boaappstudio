import { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { CENGEL_APP_ID, CENGEL_UPDATED } from "@/data/cengel-bulmaca-legal";
import { FIC_APP_ID, FIC_UPDATED } from "@/data/fakeincomingcall-legal";
import { KASETRO_APP_ID, KASETRO_UPDATED } from "@/data/kasetro-legal";
import { CILTARA_UPDATED, ciltaraLegalPaths } from "@/data/ciltara-legal";
import { DOZELUMP_APP_ID, DOZELUMP_UPDATED } from "@/data/lumpalarm-legal";
import { OUTDEX_APP_ID, OUTDEX_UPDATED } from "@/data/outdex-legal";
import { SY_APP_ID, SY_UPDATED } from "@/data/sanayuruyorum-legal";
import { absoluteUrl, CONTENT_UPDATED, languageAlternates } from "@/lib/seo";

const legalUpdated: Record<string, string> = {
    rollbye: "2026-11-20",
    [FIC_APP_ID]: FIC_UPDATED,
    [CENGEL_APP_ID]: CENGEL_UPDATED,
    [SY_APP_ID]: SY_UPDATED,
    [OUTDEX_APP_ID]: OUTDEX_UPDATED,
    [DOZELUMP_APP_ID]: DOZELUMP_UPDATED,
    [KASETRO_APP_ID]: KASETRO_UPDATED,
};

/** One entry for each language, and each one lists both. */
function bothLanguages(path: string, lastModified: string): MetadataRoute.Sitemap {
    const languages = languageAlternates(path);
    return [languages.en, languages.tr].map((url) => ({ url, lastModified, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
    const sitePages = ["/privacy-policy", "/terms-of-service", "/cookie-policy"].map((path) => ({
        url: absoluteUrl(path),
        lastModified: CONTENT_UPDATED,
    }));

    const appPages = apps.flatMap((app) => {
        const updated = legalUpdated[app.id] ?? CONTENT_UPDATED;
        const legalPaths = [app.privacyPolicy, app.termsUrl ?? `/terms-of-service/${app.id}`, app.deleteDataUrl, app.supportPageUrl];

        // An app without its own folder is served by the [slug] pages, in English only.
        if (!app.privacyPolicy.startsWith("/apps/")) {
            return [`/apps/${app.id}`, ...legalPaths]
                .filter((path) => path !== undefined)
                .map((path) => ({ url: absoluteUrl(path), lastModified: updated }));
        }
        return [
            ...bothLanguages(`/apps/${app.id}`, CONTENT_UPDATED),
            ...legalPaths.filter((path) => path !== undefined).flatMap((path) => bothLanguages(path, updated)),
        ];
    });

    // Ciltara has no app page yet.
    const ciltaraPages = Object.values(ciltaraLegalPaths).flatMap((path) => bothLanguages(path, CILTARA_UPDATED));

    return [...["/", "/apps", "/support"].flatMap((path) => bothLanguages(path, CONTENT_UPDATED)), ...sitePages, ...appPages, ...ciltaraPages];
}
