"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import AppDemo from "@/components/AppDemo";
import BoaBoard, { type BoardLayout } from "@/components/BoaBoard";
import LocaleSwitch from "@/components/LocaleSwitch";
import Phone from "@/components/Phone";
import StoreBadge from "@/components/StoreBadge";
import type { LegalLocale } from "@/data/rollbye-legal";

export type StageApp = { id: string; name: string; line: string; icon: string; bg: string; fg: string; href: string; playUrl?: string };

type HomeStageProps = {
  apps: StageApp[];
  locale: LegalLocale;
  copy: Record<"headline" | "lead" | "hungry" | "full" | "close" | "phone" | "board" | "more" | "coming", string>;
};

const LIME = "#c8f45c";
const GREEN = "#0b7a52";
const INK = "#101935";

const wide: BoardLayout = {
  columns: 14,
  rows: 5,
  dx: 56,
  dy: 74,
  spots: [[1, 0], [4, 2], [7, 0], [10, 2], [12, 0], [1, 3], [7, 3]],
  start: [[-6, 4], [-5, 4], [-4, 4], [-3, 4], [-2, 4], [-1, 4], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
  className: "hidden md:block",
};
const narrow: BoardLayout = {
  columns: 7,
  rows: 6,
  dx: 50,
  dy: 66,
  spots: [[1, 0], [3, 0], [5, 0], [1, 2], [3, 2], [5, 2], [1, 4]],
  start: [[-5, 5], [-4, 5], [-3, 5], [-2, 5], [-1, 5], [0, 5], [1, 5], [2, 5], [3, 5], [4, 5]],
  className: "mx-auto max-w-[420px] md:hidden",
};

function Face({ text }: { text: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-6 text-center" style={{ background: LIME, color: INK }}>
      <svg viewBox="0 0 240 230" className="w-full" aria-hidden="true">
        {[64, 176].map((x) => (
          <g key={x} className="boa-blink" style={{ transformOrigin: `${x}px 70px` }}>
            <circle cx={x} cy="70" r="46" fill="#fff" />
            <g className="boa-look"><circle cx={x} cy="70" r="21" fill={INK} /><circle cx={x + 7} cy="62" r="6" fill="#fff" /></g>
          </g>
        ))}
        <path d="M112 168V204M112 204L98 222M112 204L126 222" transform="translate(8 0)" fill="none" stroke="#ff5a4e" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 150Q120 192 196 150" fill="none" stroke={GREEN} strokeWidth="11" strokeLinecap="round" />
      </svg>
      <p className="mt-6 font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-tight text-balance">{text}</p>
    </div>
  );
}

export default function HomeStage({ apps, locale, copy }: HomeStageProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const phone = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const app = apps.find(({ id }) => id === openId);

  // The header sits outside this section, so the colour is shared through the root element.
  useEffect(() => {
    const root = document.documentElement.style;
    if (app) {
      root.setProperty("--stage-bg", app.bg);
      root.setProperty("--stage-fg", app.fg);
    }
    return () => {
      root.removeProperty("--stage-bg");
      root.removeProperty("--stage-fg");
    };
  }, [app]);

  const eat = useCallback((id: string) => {
    setStep(0);
    setOpenId(id);
    setTried((ids) => (ids.includes(id) ? ids : [...ids, id]));
    // On a phone the demo is below the board.
    if (window.innerWidth < 1024) phone.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  const close = () => {
    setOpenId(null);
    if (window.innerWidth < 1024) stage.current?.scrollIntoView({ behavior: "smooth" });
  };

  const look = (event: PointerEvent<HTMLElement>) => {
    const box = phone.current?.getBoundingClientRect();
    if (!box) return;
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height * 0.4);
    const far = Math.max(1, Math.hypot(x, y));
    phone.current?.style.setProperty("--look", `translate(${(x / far) * 20}px, ${(y / far) * 20}px)`);
  };

  const onLight = app ? app.fg !== "#ffffff" : false;
  const board = { apps, label: copy.board, color: onLight ? GREEN : LIME, eye: onLight ? "#ffffff" : INK, onEat: eat };

  const info = app ? (
    <div key={app.id} className="demo-pop flex flex-wrap items-center justify-between gap-x-8 gap-y-4 xl:flex-nowrap">
      <p className="max-w-[38ch] text-lg leading-normal">
        <strong className="block font-display text-2xl font-extrabold tracking-tight">{app.name}</strong>
        {app.line}
      </p>
      <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
        {app.playUrl ? <StoreBadge store="googlePlay" href={app.playUrl} appName={app.name} locale={locale} className="h-13" /> : <span className="font-semibold">{copy.coming}</span>}
        <Link href={app.href} className="py-2 font-semibold underline underline-offset-4">{copy.more}</Link>
      </div>
    </div>
  ) : null;

  return (
    <section ref={stage} onPointerMove={look} className="stage overflow-hidden">
      <div className="shell flex justify-end pt-1 lg:justify-start"><LocaleSwitch path="/" locale={locale} /></div>
      <div className="shell grid items-start gap-x-14 gap-y-8 pb-14 pt-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:pb-16">
        <div>
          <h1 className="display-lg max-w-[17ch]">{copy.headline}</h1>
          {/* On a wide screen the app takes the place of the intro, so its store button is never below the fold. */}
          <div aria-live="polite" className="mt-4 lg:min-h-[10.5rem] xl:min-h-[7.25rem]">
            {app ? <div className="hidden lg:block">{info}</div> : null}
            <p className={`max-w-[52ch] text-lg leading-normal text-pretty lg:text-xl ${app ? "lg:hidden" : ""}`}>{copy.lead}</p>
          </div>
          <div className="mt-8 lg:mt-5">
            <BoaBoard {...board} layout={wide} />
            <BoaBoard {...board} layout={narrow} />
          </div>
        </div>

        <div ref={phone} className="lg:-mt-12">
          <Phone label={copy.phone}>
            {app ? (
              <>
                <AppDemo key={app.id} id={app.id} locale={locale} step={step} setStep={setStep} />
                <button type="button" onClick={close} className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-[#0b1022] px-4 py-1 text-[13px] font-semibold text-white">
                  {copy.close}
                </button>
              </>
            ) : (
              <Face text={tried.length === apps.length ? copy.full : copy.hungry} />
            )}
          </Phone>
        </div>

        {app ? <div className="lg:hidden">{info}</div> : null}
      </div>
    </section>
  );
}
