import FAQ from "@/components/FAQ";
import HomePhone from "@/components/HomePhone";
import JsonLd from "@/components/JsonLd";
import NeedList from "@/components/NeedList";
import { appTheme, hasLink } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { faqData } from "@/data/faq";
import { appListJsonLd, faqNode, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const inWords = (count: number) => numbers[count] ?? String(count);

const published = apps.filter((app) => hasLink(app.storeLinks.googlePlay));
const upcoming = apps.filter((app) => !hasLink(app.storeLinks.googlePlay));

const phoneApps = apps.map(({ id, icon, storeLinks }) => {
  const { shortName, line, bg, fg } = appTheme(id);
  return { id, icon, line, bg, fg, name: shortName, playUrl: hasLink(storeLinks.googlePlay) ? storeLinks.googlePlay : undefined };
});

export const metadata = pageMetadata({
  title: "Boa Apps Studio – Small Android Apps with Character",
  description:
    "Boa Apps Studio makes small mobile apps: Fake Call, Rollbye, Çengel Bulmaca, Walking to You, Outdex, Dozelump and Kasetro. Free to download, no account needed.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <HomePhone apps={phoneApps} />

      <section className="shell section-y">
        <h2 className="display-md mb-9 lg:mb-14">What do you need today?</h2>
        <NeedList />
      </section>

      <section id="faq" className="bg-ground">
        <div className="shell section-y grid items-start gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="display-md">Questions people ask</h2>
            <p className="mt-6 max-w-[40ch] text-[1.2rem] leading-relaxed">
              Boa Apps Studio is a mobile app studio. It makes {inWords(apps.length).toLowerCase()} apps.{" "}
              {inWords(published.length)} are on Google Play today
              {upcoming.length > 0 ? `, and ${upcoming.map((app) => app.name.split(":")[0]).join(" and ")} is coming soon` : ""}.
            </p>
          </div>
          <FAQ items={faqData} />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [organizationJsonLd(), websiteJsonLd(), appListJsonLd(apps), faqNode(faqData)],
        }}
      />
    </>
  );
}
