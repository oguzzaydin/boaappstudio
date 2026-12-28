"use client";

import { useState } from "react";
import AppDemo from "@/components/AppDemo";
import Phone from "@/components/Phone";
import type { LegalLocale } from "@/data/rollbye-legal";

type HowItWorksProps = {
  id: string;
  locale: LegalLocale;
  title: string;
  hint: string;
  phoneLabel: string;
  steps: { title: string; text: string }[];
  bg: string;
  fg: string;
};

/** The steps and the phone move together: play on the phone, or tap a step to jump to it. */
export default function HowItWorks({ id, locale, title, hint, phoneLabel, steps, bg, fg }: HowItWorksProps) {
  const [step, setStep] = useState(0);
  return (
    <section id="try" className="shell section-y grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
      <div>
        <h2 className="display-md">{title}</h2>
        <p className="mt-4 max-w-[44ch] text-xl leading-normal">{hint}</p>
        <ol className="mt-9 grid gap-3">
          {steps.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => setStep(index)}
                aria-current={index === step ? "step" : undefined}
                className="grid w-full grid-cols-[2.5rem_1fr] rounded-3xl px-5 py-5 text-left transition-colors sm:px-7"
                style={index === step ? { background: bg, color: fg } : undefined}
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-tight">{index + 1}</span>
                <span>
                  <span className="block font-display text-[1.75rem] font-extrabold leading-tight tracking-tight">{item.title}</span>
                  <span className="mt-1 block text-lg leading-relaxed text-pretty">{item.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <Phone label={phoneLabel}>
        <AppDemo id={id} locale={locale} step={step} setStep={setStep} />
      </Phone>
    </section>
  );
}
