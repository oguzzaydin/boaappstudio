import AppList from "@/components/AppList";
import BoaHero from "@/components/BoaHero";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { hasLink } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { faqData } from "@/data/faq";
import { appListJsonLd, faqNode, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const inWords = (count: number) => numbers[count] ?? String(count);

const published = apps.filter((app) => hasLink(app.storeLinks.googlePlay));
const upcoming = apps.filter((app) => !hasLink(app.storeLinks.googlePlay));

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
      <section className="bg-blush pb-6 lg:pb-12">
        <div className="shell grid items-end gap-6 pb-6 pt-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 lg:pb-9 lg:pt-12">
          <h1 className="display-xl md:whitespace-nowrap">
            {inWords(apps.length)} apps.{" "}
            <br />
            One hungry boa.
          </h1>
          <p className="mb-2 max-w-[36ch] md:justify-self-end text-lg leading-normal text-pretty lg:text-[1.35rem]">
            Boa Apps Studio makes small mobile apps: an alarm with a sleepy creature, letters you deliver on foot, a phone that
            becomes a cassette player.
          </p>
        </div>
        <BoaHero />
      </section>

      <section className="shell section-y">
        <h2 className="display-md mb-9 lg:mb-14">What’s inside</h2>
        <AppList />
      </section>

      <section id="faq" className="bg-mint">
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
