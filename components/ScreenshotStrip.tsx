import Image from "next/image";

type ScreenshotStripProps = {
  screenshots: string[];
  alts?: string[];
  appName: string;
  /** Position of the first screenshot in the full list, for the fallback alt text. */
  offset?: number;
  label: string;
};

/** Scrolls sideways when the screenshots do not fit. Focusable, so the arrow keys scroll it too. */
export default function ScreenshotStrip({ screenshots, alts, appName, offset = 0, label }: ScreenshotStripProps) {
  return (
    <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto pb-4 [scrollbar-width:thin]">
      <ul className="mx-auto flex w-max snap-x gap-5 px-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-80rem)/2+3.5rem))] lg:gap-7">
        {screenshots.map((src, index) => (
          <li key={src} className="w-[230px] shrink-0 snap-center sm:w-[280px] lg:w-[320px]">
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
