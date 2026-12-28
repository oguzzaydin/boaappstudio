"use client";

import { useState } from "react";

export default function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="cursor-pointer rounded-[1.25rem] px-6 py-4 text-lg font-semibold ring-2 ring-inset ring-current"
    >
      {copied ? done : label}
    </button>
  );
}
