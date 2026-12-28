"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AppDemo from "@/components/AppDemo";
import Phone from "@/components/Phone";
import LocaleSwitch from "@/components/LocaleSwitch";
import StoreBadge from "@/components/StoreBadge";
import type { LegalLocale } from "@/data/rollbye-legal";

export type HomeApp = { id: string; name: string; line: string; icon: string; bg: string; fg: string; href: string; playUrl?: string };

type HomePhoneProps = {
  apps: HomeApp[];
  locale: LegalLocale;
  copy: Record<"headline" | "lead" | "close" | "phone" | "more" | "coming", string>;
};

/** The boa crawls between the icons once, like in the old phone game. */
const PATH = "M-20 170H266V296H14V422H140V476H192";

export default function HomePhone({ apps, locale, copy }: HomePhoneProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const app = apps.find(({ id }) => id === openId);

  // The header sits outside this section, so the colour is shared through the root element.
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--stage-bg", app?.bg ?? "");
    root.setProperty("--stage-fg", app?.fg ?? "");
    return () => {
      root.removeProperty("--stage-bg");
      root.removeProperty("--stage-fg");
    };
  }, [app]);

  return (
    <section className="stage">
      <div className="shell flex justify-end pt-1 lg:justify-start"><LocaleSwitch path="/" locale={locale} /></div>
      <div className="shell grid items-center gap-x-20 gap-y-8 pb-16 pt-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:-mt-12 lg:pb-20 lg:pt-4">
        <div className="max-w-[42rem] lg:self-end">
          <h1 className="display-xl text-balance">{copy.headline}</h1>
          <p className={`mt-6 max-w-[36ch] text-xl leading-normal text-pretty lg:text-2xl lg:leading-normal ${app ? "lg:hidden" : ""}`}>
            {copy.lead}
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Phone label={copy.phone}>
          {app ? (
            <>
              <AppDemo key={app.id} id={app.id} locale={locale} step={step} setStep={setStep} />
              <button type="button" onClick={() => setOpenId(null)} className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-[#0b1022] px-4 py-1 text-[13px] font-semibold text-white">
                {copy.close}
              </button>
            </>
          ) : (
            <div className="relative h-full bg-[#0b7a52]">
              <svg viewBox="0 0 280 580" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d={PATH} pathLength="1" className="boa-body" fill="none" stroke="#c8f45c" strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" />
                <g className="boa-head" style={{ offsetPath: `path("${PATH}")` }}>
                  <path d="M20 0H32M32 0L39 -5M32 0L39 5" stroke="#ff5a4e" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <rect x="-10" y="-13" width="32" height="26" rx="13" fill="#c8f45c" />
                  <circle cx="10" cy="-5" r="3" fill="#0b1022" /><circle cx="10" cy="5" r="3" fill="#0b1022" />
                </g>
              </svg>
              <ul className="relative grid grid-cols-2 gap-x-8 px-7 pt-14">
                {apps.map((item) => (
                  <li key={item.id} className="h-[126px]">
                    <button type="button" onClick={() => { setStep(0); setOpenId(item.id); }} className="group block w-full text-center">
                      <Image src={item.icon} alt="" width={140} height={140} className="mx-auto h-[84px] w-[84px] rounded-[24%] transition-transform group-hover:scale-110 group-active:scale-90" />
                      <span className="mt-1 block whitespace-nowrap text-[13px] font-semibold leading-none tracking-tight text-white">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Phone>
        </div>

        {/* Under the phone on small screens, under the headline on large ones. */}
        <div className={`lg:self-start ${app ? "lg:min-h-[13rem]" : ""}`} aria-live="polite">
          {app ? (
            <div key={app.id} className="demo-pop">
              <p className="font-display text-3xl font-extrabold tracking-tight">{app.name}</p>
              <p className="mt-2 max-w-[38ch] text-xl leading-normal text-pretty">{app.line}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {app.playUrl ? <StoreBadge store="googlePlay" href={app.playUrl} appName={app.name} locale={locale} className="h-14" /> : <span className="font-semibold">{copy.coming}</span>}
                <Link href={app.href} className="py-2 text-lg font-semibold underline underline-offset-4">
                  {copy.more}: {app.name}
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
