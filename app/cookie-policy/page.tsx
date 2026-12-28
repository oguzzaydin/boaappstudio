
import { Cookie } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Cookie Policy",
    description: "How Boa Apps Studio uses essential cookies and anonymous analytics cookies on this website.",
    path: "/cookie-policy",
});

export default function CookiePolicy() {
    return (
        <div className="bg-white">
            <JsonLd
                data={breadcrumbJsonLd([
                    { name: "Home", path: "/" },
                    { name: "Cookie Policy", path: "/cookie-policy" },
                ])}
            />
            {/* Header */}
            <div className="bg-ground">
                <div className="shell py-16 sm:py-24">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center justify-center p-3 mb-6 bg-white rounded-2xl text-boa">
                            <Cookie className="h-8 w-8" />
                        </div>
                        <h1 className="display-md mb-6">
                            Cookie Policy
                        </h1>
                        <p className="text-lg text-ink/85">
                            How we use cookies and similar technologies.
                        </p>
                        <p className="mt-4 text-sm text-ink/75">
                            Last Updated: January 2026
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="shell py-16">
                <div className="max-w-3xl mx-auto prose prose-slate prose-lg">

                    <section className="mb-10">
                        <h2 className="font-display text-3xl font-bold tracking-tight mb-4">1. What are Cookies?</h2>
                        <p>
                            Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the owners of the site.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="font-display text-3xl font-bold tracking-tight mb-4">2. How We Use Cookies</h2>
                        <p>
                            Boa App Studio uses minimal cookies solely for the purpose of analyzing website traffic and improving user experience. We do not use cookies for targeted advertising or user profiling.
                        </p>
                        <p className="mt-4 font-semibold ">Types of cookies we may use:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2 text-ink/85">
                            <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
                            <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website by collecting and reporting information anonymously.</li>
                        </ul>
                    </section>

                    <section className="mb-10">
                        <h2 className="font-display text-3xl font-bold tracking-tight mb-4">3. Managing Cookies</h2>
                        <p>
                            Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set and how to manage and delete them, visit <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-boa underline underline-offset-4">www.aboutcookies.org</a> or <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-boa underline underline-offset-4">www.allaboutcookies.org</a>.
                        </p>
                    </section>

                </div>
            </div>
        </div>
    );
}
