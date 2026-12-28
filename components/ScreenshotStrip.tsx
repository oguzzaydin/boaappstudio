import Image from "next/image";
import type { CSSProperties } from "react";

type ScreenshotStripProps = {
  screenshots: string[];
  alts?: string[];
  appName: string;
  /** Position of the first screenshot in the full list, for the fallback alt text. */
  offset?: number;
  label: string;
};

// Full rows from 1024 pixels up: 5 stand in one row, 6 are 3 and 3, 7 and 8 are two rows of 4.
const columns = (count: number) => (count === 6 ? 3 : count <= 5 ? count : 4);

/**
 * From 1024 pixels up every screenshot is in view and nothing scrolls. On smaller screens it is a row to swipe,
 * and it is focusable, so the arrow keys scroll it too.
 */
export default function ScreenshotStrip({ screenshots, alts, appName, offset = 0, label }: ScreenshotStripProps) {
  return (
    <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto pb-4 [scrollbar-color:color-mix(in_srgb,currentColor_45%,transparent)_transparent] [scrollbar-width:thin] lg:overflow-visible lg:pb-0">
      <ul
        className="flex w-max snap-x gap-5 px-[clamp(1.25rem,4vw,3.5rem)] lg:mx-auto lg:grid lg:w-full lg:max-w-[80rem] lg:gap-7 lg:[grid-template-columns:repeat(var(--columns),minmax(0,20rem))]"
        style={{ "--columns": columns(screenshots.length) } as CSSProperties}
      >
        {screenshots.map((src, index) => (
          <li key={src} className="w-[230px] shrink-0 snap-center sm:w-[280px] lg:w-auto">
            <Image
              src={src}
              alt={alts?.[index] ?? `${appName} screenshot ${offset + index + 1}`}
              width={640}
              height={1138}
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 280px, 230px"
              className="block aspect-[9/16] w-full rounded-[2rem] object-cover object-top"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
