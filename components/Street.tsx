"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import MotionButton, { roundButton } from "@/components/MotionButton";

type StreetProps = {
  children: ReactNode;
  labels: Record<"back" | "forward" | "pause" | "play", string>;
};

/** The row of shops. It gets longer with every app, and the arrows appear when it no longer fits. */
export default function Street({ children, labels }: StreetProps) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const update = () =>
      setEdge({ start: element.scrollLeft < 4, end: element.scrollLeft + element.clientWidth > element.scrollWidth - 4 });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  const walk = (direction: number) => row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div>
      <ul ref={row} className="street">{children}</ul>
      <div className="street-road">
        <div className="shell flex items-center justify-end gap-2.5 py-3.5">
          {edge.start && edge.end ? null : (
            <>
              <button type="button" className={roundButton} aria-label={labels.back} disabled={edge.start} onClick={() => walk(-1)}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className={roundButton} aria-label={labels.forward} disabled={edge.end} onClick={() => walk(1)}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d="M9 4L17 12L9 20" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </>
          )}
          <MotionButton pause={labels.pause} play={labels.play} />
        </div>
      </div>
    </div>
  );
}
