import Image from "next/image";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import { appTheme } from "@/data/app-themes";
import { apps } from "@/data/apps";

const email = "contact@boaappstudio.com";

const resources = [
    { title: "Questions people ask", text: "Price, accounts, data, and iPhone.", href: "/#faq" },
    { title: "Privacy policy", text: "How this website handles data, with a link to each app’s own policy.", href: "/privacy-policy" },
    { title: "Terms of service", text: "The rules for using the website and the apps.", href: "/terms-of-service" },
];

export default function SupportPage() {
    return (
        <>
            <section className="bg-blush">
                <div className="shell pb-16 pt-8 lg:pb-24 lg:pt-12">
                    <h1 className="display-lg">We are here to help.</h1>
                    <p className="mt-5 max-w-[52ch] text-lg leading-normal lg:text-xl">
                        Found a bug, have a question about your data, or want to say hello? Write to us. Tell us which app and which
                        phone you use. We reply within 24 to 48 hours.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <a href={`mailto:${email}`} className="rounded-[1.25rem] bg-ink px-6 py-4 text-lg font-semibold text-white">
                            {email}
                        </a>
                        <CopyButton text={email} />
                    </div>
                </div>
            </section>

            <section className="shell section-y">
                <h2 className="display-md mb-10">Help with an app</h2>
                <ul className="grid gap-x-10 sm:grid-cols-2">
                    {apps.map((app) => (
                        <li key={app.id} className="flex items-center gap-5 border-t-2 border-ink py-5">
                            <Image src={app.icon} alt="" width={64} height={64} className="rounded-[23%]" />
                            <div>
                                <h3 className="font-display text-2xl font-bold leading-tight">{appTheme(app.id).shortName || app.name}</h3>
                                <p className="flex flex-wrap gap-x-5 font-semibold">
                                    <Link href={app.supportPageUrl ?? `/apps/${app.id}#faq`} className="py-1.5 underline underline-offset-4">
                                        {app.supportPageUrl ? "Support page" : "Questions"}
                                    </Link>
                                    <Link href={app.privacyPolicy} className="py-1.5 underline underline-offset-4">
                                        Privacy
                                    </Link>
                                    {app.deleteDataUrl ? (
                                        <Link href={app.deleteDataUrl} className="py-1.5 underline underline-offset-4">
                                            Delete data
                                        </Link>
                                    ) : null}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="faqs" className="bg-mint">
                <div className="shell section-y grid gap-10 md:grid-cols-3">
                    {resources.map(({ title, text, href }) => (
                        <div key={href}>
                            <h2 className="font-display text-3xl font-bold tracking-tight">
                                <Link href={href} className="underline decoration-2 underline-offset-4">
                                    {title}
                                </Link>
                            </h2>
                            <p className="mt-3 text-lg leading-relaxed">{text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
