import { hasLink, priceLine } from "@/data/app-themes";
import { apps, type AppData } from "@/data/apps";
import { faqData } from "@/data/faq";
import { absoluteUrl, SITE_NAME, socialProfiles, STUDIO_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";

function appSection(app: AppData) {
  const play = app.storeLinks.googlePlay;
  const legal = [
    ["Privacy policy", app.privacyPolicy],
    ["Terms", app.termsUrl],
    ["Delete data", app.deleteDataUrl],
    ["Support", app.supportPageUrl],
  ].filter((link): link is [string, string] => Boolean(link[1]));

  return [
    `### [${app.name}](${absoluteUrl(`/apps/${app.id}`)})`,
    "",
    app.description,
    "",
    `- Price: ${priceLine(app.monetization)}. ${[app.monetizationNote, app.adNote].filter(Boolean).join(" ")}`.trimEnd(),
    `- Google Play: ${hasLink(play) ? play : "coming soon"}`,
    ...(hasLink(app.storeLinks.appStore) ? [`- App Store: ${app.storeLinks.appStore}`] : []),
    `- Turkish page: ${absoluteUrl(`/apps/${app.id}?lang=tr`)}`,
    ...legal.map(([label, path]) => `- ${label}: ${absoluteUrl(path)}`),
    `- Updated: ${app.lastUpdated}`,
  ].join("\n");
}

/** Built from the same data as the pages, so the two never disagree. */
export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    `> ${STUDIO_DESCRIPTION}`,
    "## Apps",
    ...apps.map(appSection),
    "## Questions",
    ...faqData.map(({ question, answer }) => `### ${question}\n\n${answer}`),
    "## Pages",
    [
      ["Home", "/"],
      ["All apps", "/apps"],
      ["Support", "/support"],
      ["Privacy policy", "/privacy-policy"],
      ["Terms of service", "/terms-of-service"],
      ["Cookie policy", "/cookie-policy"],
      ["Sitemap", "/sitemap.xml"],
    ]
      .map(([label, path]) => `- [${label}](${absoluteUrl(path)})`)
      .join("\n"),
    "## Contact",
    "- App support: support@boaappstudio.com\n- General: contact@boaappstudio.com\n- Legal: legal@boaappstudio.com",
    "## Social",
    socialProfiles.map(({ name, href }) => `- ${name}: ${href}`).join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
