type Props = {
  className?: string;
  size?: number;
};

/** Isotipo vectorial BotFlow — burbuja + flujo automatizado */
export function LogoMark({ className = "", size = 36 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bf-bg" x1="8" y1="4" x2="40" y2="44">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="bf-flow" x1="14" y1="18" x2="34" y2="30">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#d1fae5" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#bf-bg)" />
      <path
        d="M14 16c0-2.2 1.8-4 4-4h12c2.2 0 4 1.8 4 4v8c0 2.2-1.8 4-4 4h-7l-5 4v-4h-2c-2.2 0-4-1.8-4-4v-8z"
        fill="white"
        fillOpacity="0.95"
      />
      <circle cx="20" cy="22" r="1.6" fill="#059669" />
      <circle cx="24" cy="22" r="1.6" fill="#059669" />
      <circle cx="28" cy="22" r="1.6" fill="#059669" />
      <path
        d="M30 30h6c1.1 0 2 .9 2 2v1.5c0 .8-.7 1.5-1.5 1.5H34l-2.5 2v-2h-1c-1.1 0-2-.9-2-2V32c0-1.1.9-2 2-2z"
        fill="url(#bf-flow)"
        fillOpacity="0.95"
      />
      <path
        d="M33 12.5l4 2-4 2"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 14.5h-5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LogoProps = Props & {
  showText?: boolean;
  textClassName?: string;
};

export function Logo({
  className = "",
  size = 36,
  showText = true,
  textClassName = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {showText && (
        <span
          className={`font-display text-xl font-bold tracking-tight ${textClassName}`}
        >
          Bot<span className="text-brand-400">Flow</span>
        </span>
      )}
    </span>
  );
}
