import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import LocaleSwitch from "@/components/LocaleSwitch";
import Shopfront from "@/components/Shopfront";
import { appWords } from "@/data/app-themes";
import { apps } from "@/data/apps";
import { faqData, faqDataTr } from "@/data/faq";
import { applyAppLocale } from "@/data/rollbye-i18n";
import { localeHref, parseLegalLocale } from "@/data/rollbye-legal";
import { shopFor, supportDesk } from "@/data/shops";
import { breadcrumbJsonLd, CONTACT_EMAIL, pageMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

const copy = {
  en: {
    home: "Home",
    title: "Support",
    description: "Contact Boa Apps Studio for help with an app, a privacy question, or a general inquiry.",
    sign: "Help desk",
    headline: "We are here to help.",
    lead: "Found a bug, have a question about your data, or want to say hello? Write to us. We reply within 24 to 48 hours.",
    copy: "Copy address",
    copied: "Copied",
    tellTitle: "Write these three things, and we can help faster",
    tell: ["Which app you use", "Which phone you have", "What you did, and what happened"],
    appsTitle: "Which app is it about?",
    questions: "Questions",
    support: "Support",
    privacy: "Privacy",
    deleteData: "Delete data",
    faqTitle: "Questions people ask",
    sitePrivacy: "Privacy policy of this website",
    siteTerms: "Terms of service",
  },
  tr: {
    home: "Ana sayfa",
    title: "Destek",
    description: "Bir uygulamayla ilgili yardım, gizlilik sorusu veya başka bir konu için Boa Apps Studio’ya yaz.",
    sign: "Danışma",
    headline: "Yardım için buradayız.",
    lead: "Bir hata mı buldun, verilerinle ilgili bir sorun mu var, yoksa selam mı vermek istiyorsun? Bize yaz. 24 ile 48 saat içinde yanıt veririz.",
    copy: "Adresi kopyala",
    copied: "Kopyalandı",
    tellTitle: "Şu üç şeyi yaz, daha hızlı yardım edelim",
    tell: ["Hangi uygulamayı kullanıyorsun", "Telefonun hangi model", "Ne yaptın ve ne oldu"],
    appsTitle: "Hangi uygulama hakkında?",
    questions: "Sorular",
    support: "Destek",
    privacy: "Gizlilik",
    deleteData: "Verileri sil",
    faqTitle: "Merak edilenler",
    sitePrivacy: "Bu sitenin gizlilik politikası (İngilizce)",
    siteTerms: "Kullanım koşulları (İngilizce)",
  },
};

export async function generateMetadata({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const { title, description } = copy[locale];
  return pageMetadata({ title, description, path: "/support", locale });
}

export default async function SupportPage({ searchParams }: PageProps) {
  const locale = parseLegalLocale((await searchParams).lang);
  const t = copy[locale];
  const link = "inline-block py-1.5 underline underline-offset-4";

  return (
    <div lang={locale}>
      <section className="evening">
        <div className="shell grid gap-10 pt-1 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-16">
          <div className="md:pb-20">
            <div className="flex justify-end sm:-ml-3 sm:justify-start"><LocaleSwitch path="/support" locale={locale} /></div>
            <h1 className="display-lg mt-3">{t.headline}</h1>
            <p className="mt-4 max-w-[50ch] text-xl leading-normal lg:text-[1.4rem]">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-[1.25rem] bg-white px-6 py-4 text-lg font-semibold text-ink">{CONTACT_EMAIL}</a>
              <CopyButton text={CONTACT_EMAIL} label={t.copy} done={t.copied} />
            </div>
          </div>
          <Shopfront shop={supportDesk} name={t.sign} locale={locale} className="w-56 justify-self-center self-end md:w-full md:max-w-80" />
        </div>
        <div className="street-road h-8" />
      </section>

      <section className="shell section-y">
        <h2 className="display-md max-w-[18em]">{t.tellTitle}</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-4 text-xl leading-normal md:grid-cols-3">
          {t.tell.map((item) => <li key={item} className="border-t-4 border-ink pt-4 font-semibold">{item}</li>)}
        </ul>
      </section>

      <section className="bg-ground">
        <div className="shell section-y">
          <h2 className="display-md mb-12">{t.appsTitle}</h2>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {apps.map((base, index) => {
              const app = applyAppLocale(base, locale);
              const name = appWords(app.id, locale).shortName || app.name;
              const links = [
                { label: t.questions, href: `${localeHref(`/apps/${app.id}`, locale)}#faq` },
                { label: t.support, href: app.supportPageUrl && localeHref(app.supportPageUrl, locale) },
                { label: t.privacy, href: localeHref(app.privacyPolicy, locale) },
                { label: t.deleteData, href: app.deleteDataUrl && localeHref(app.deleteDataUrl, locale) },
              ];
              return (
                <li key={app.id} className="grid grid-cols-[8.5rem_1fr] items-end gap-6">
                  <Shopfront shop={shopFor(app.id, app.icon)} name={name} locale={locale} index={index} />
                  <div>
                    <h3 className="mb-1 font-display text-2xl font-extrabold leading-tight tracking-tight">{name}</h3>
                    <ul className="font-semibold">
                      {links.map(({ label, href }) => (href ? <li key={label}><Link href={href} className={link}>{label}</Link></li> : null))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="faqs" className="shell section-y grid items-start gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="display-md">{t.faqTitle}</h2>
          <p className="mt-6 grid justify-items-start gap-1 text-lg font-semibold">
            <Link href="/privacy-policy" className={link}>{t.sitePrivacy}</Link>
            <Link href="/terms-of-service" className={link}>{t.siteTerms}</Link>
          </p>
        </div>
        <FAQ items={locale === "tr" ? faqDataTr : faqData} />
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: t.home, path: localeHref("/", locale) }, { name: t.title, path: localeHref("/support", locale) }])} />
    </div>
  );
}
