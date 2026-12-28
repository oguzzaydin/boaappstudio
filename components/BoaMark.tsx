/** The studio icon: a boa curled into the letter B. The same drawing is in public/icon.svg. */
export default function BoaMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <rect width="512" height="512" rx="116" fill="#0b5d43" />
      <g transform="translate(-3 -14) scale(1.06)" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M184 314V128H272A64 64 0 0 1 272 256H252M240 256H286A74 74 0 0 1 286 404H206"
          fill="none"
          stroke="#f9b9d0"
          strokeWidth="68"
        />
        <path d="M150 410H98M98 410L78 396M98 410L78 424" fill="none" stroke="#ff6b6b" strokeWidth="10" />
        <path d="M272 370C240 370 232 358 196 358C158 358 134 378 134 404C134 432 158 450 196 450C232 450 240 438 272 438Z" fill="#f9b9d0" />
        <circle cx="184" cy="392" r="17" fill="#ffd23f" />
        <rect x="180" y="381" width="8" height="22" rx="4" fill="#0a2b21" />
      </g>
    </svg>
  );
}
