type FAQProps = {
  items: { question: string; answer: string }[];
};

/** Plain <details>, so every answer is in the HTML and works without JavaScript. */
export default function FAQ({ items }: FAQProps) {
  return (
    <div>
      {items.map((item, index) => (
        <details key={item.question} open={index === 0} className="group border-t-2 border-current py-5">
          <summary className="flex min-h-11 items-center justify-between gap-5">
            <h3 className="font-display text-[1.4rem] font-bold leading-tight tracking-tight">{item.question}</h3>
            <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">
              <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="mt-2 max-w-[62ch] pr-12 text-lg leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
