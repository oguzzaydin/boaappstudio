"use client";

import { useEffect, useState } from "react";

type MotionButtonProps = { pause: string; play: string };

export const roundButton = "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink disabled:opacity-35";

/** Stops and starts the moving pictures in every shop on the page. */
export default function MotionButton({ pause, play }: MotionButtonProps) {
  const [still, setStill] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
    return () => document.documentElement.removeAttribute("data-still");
  }, [still]);

  return (
    <button type="button" className={`${roundButton} motion-reduce:hidden`} aria-label={still ? play : pause} onClick={() => setStill(!still)}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">{still ? <path d="M7 4L20 12L7 20Z" /> : <path d="M6 4H10V20H6ZM14 4H18V20H14Z" />}</svg>
    </button>
  );
}
