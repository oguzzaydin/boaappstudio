import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-ground">
      <div className="shell pb-24 pt-8 lg:pb-32 lg:pt-12">
        <h1 className="display-lg">The boa did not eat this page.</h1>
        <p className="mt-5 max-w-[46ch] text-lg leading-normal lg:text-xl">
          It is not here. The address may be wrong, or the page may have moved.
        </p>
        <div className="mt-9 flex flex-wrap gap-3 text-lg font-semibold">
          <Link href="/apps" className="rounded-[1.25rem] bg-ink px-6 py-4 text-white">
            See all apps
          </Link>
          <Link href="/support" className="rounded-[1.25rem] px-6 py-4 ring-2 ring-inset ring-ink">
            Get help
          </Link>
        </div>
      </div>
    </section>
  );
}
