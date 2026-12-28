import AppList from "@/components/AppList";
import JsonLd from "@/components/JsonLd";
import { apps } from "@/data/apps";
import { appListJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "All Apps",
  description:
    "Every app by Boa Apps Studio: a fake call, a photo cleaner, a Turkish crossword, letters you walk, an app blocker, an alarm clock and a cassette home screen.",
  path: "/apps",
});

export default function AppsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Apps", path: "/apps" },
        ])}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...appListJsonLd(apps) }} />
      <section className="bg-ground">
        <div className="shell pb-14 pt-8 lg:pb-20 lg:pt-12">
          <h1 className="display-lg">All our apps</h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-normal lg:text-xl">
            Pick one to see how it works, what it costs, and what happens with your data.
          </p>
        </div>
      </section>
      <section className="shell section-y">
        <h2 className="sr-only">Apps</h2>
        <AppList />
      </section>
    </>
  );
}
