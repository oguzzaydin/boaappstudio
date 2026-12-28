import type { ReactNode } from "react";

/** The phone the demos run in. The screen is always 280 by 580, and the CSS class scales it. */
export default function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="region" aria-label={label} className="phone relative mx-auto h-[600px] w-[300px] shrink-0 rounded-[3.25rem] bg-[#0b1022] p-2.5">
      <div className="relative h-full overflow-hidden rounded-[2.65rem]">{children}</div>
      <span className="pointer-events-none absolute left-1/2 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-[#0b1022]" aria-hidden="true" />
    </div>
  );
}
