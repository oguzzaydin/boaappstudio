"use client";

import Image from "next/image";
import { useState } from "react";

type ScreenLoopProps = {
  /** Real app screens, cropped to the phone, in the order a person sees them. */
  frames: { src: string; alt: string; /** Where the finger taps, in percent from the top. */ tap?: number }[];
  pause: string;
  play: string;
};

const SECONDS = 2.6;

/** A short loop of the app in use. It is made of pictures and CSS, so it is far lighter than a GIF or a video. */
export default function ScreenLoop({ frames, pause, play }: ScreenLoopProps) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-[330px]">
      <div className={`relative aspect-[560/1088] overflow-hidden rounded-t-[3rem] border-[11px] border-b-0 border-[#0b1022] bg-[#0b1022] ${paused ? "loop-paused" : ""}`}>
        {frames.map(({ src, alt, tap }, index) => (
          <div key={src} className="loop-frame absolute inset-0" style={{ animationDuration: `${frames.length * SECONDS}s`, animationDelay: `${index * SECONDS}s` }}>
            <Image src={src} alt={alt} width={560} height={1088} priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes="330px" className="h-full w-full object-cover object-top" />
            {tap ? <span className="loop-tap" style={{ top: `${tap}%`, animationDuration: `${frames.length * SECONDS}s`, animationDelay: `${index * SECONDS}s` }} /> : null}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? play : pause} className="loop-button absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-[#0b1022]/80 text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">{paused ? <path d="M7 4L20 12L7 20Z" /> : <path d="M6 4H10V20H6ZM14 4H18V20H14Z" />}</svg>
      </button>
    </div>
  );
}
