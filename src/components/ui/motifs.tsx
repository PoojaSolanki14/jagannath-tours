import { cn } from "@/lib/utils";

/**
 * Hand-drawn temple shikhara with its dhwaja (flag) — a nod to the
 * Dwarkadhish temple, whose flag is changed several times every day.
 */
export function Shikhara({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 300" className={cn("text-kumkum", className)} aria-hidden="true">
      <line x1="100" y1="8" x2="100" y2="66" stroke="currentColor" strokeWidth="2.5" />
      <g className="dhwaja">
        <path d="M101 10 C120 8 138 16 158 20 C140 26 122 30 101 38 Z" fill="#F2A51A" />
        <path d="M101 19 C118 18 132 22 148 23 C132 26 118 28 101 31 Z" fill="#7A1F1F" opacity=".85" />
      </g>
      <circle cx="100" cy="68" r="5" fill="currentColor" />
      <path d="M90 82 Q100 70 110 82 Z" fill="currentColor" />
      <path d="M64 236 C66 160 84 110 100 84 C116 110 134 160 136 236 Z" fill="currentColor" />
      <g stroke="#FFFAF1" strokeOpacity=".35" strokeWidth="1.5" fill="none">
        <path d="M84 120 Q100 114 116 120" />
        <path d="M77 150 Q100 143 123 150" />
        <path d="M72 180 Q100 172 128 180" />
        <path d="M68 210 Q100 201 132 210" />
        <path d="M100 90 V232" strokeDasharray="3 6" />
      </g>
      <path d="M30 236 C32 206 40 192 48 184 C56 192 64 206 66 236 Z" fill="currentColor" opacity=".8" />
      <path d="M134 236 C136 206 144 192 152 184 C160 192 168 206 170 236 Z" fill="currentColor" opacity=".8" />
      <rect x="22" y="236" width="156" height="14" rx="2" fill="currentColor" />
      <rect x="12" y="250" width="176" height="10" fill="currentColor" opacity=".85" />
      <rect x="4" y="260" width="192" height="10" fill="currentColor" opacity=".7" />
      <path d="M88 250 V236 Q100 222 112 236 V250 Z" fill="#FFFAF1" opacity=".3" />
    </svg>
  );
}

/** Wavy line for the sea at Dwarka (Gomti ghat / Arabian Sea). */
export function Waves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className={cn("h-6 w-full text-mor", className)} aria-hidden="true">
      <path d="M0 20 Q 37.5 5 75 20 T 150 20 T 225 20 T 300 20 T 375 20 T 450 20 T 525 20 T 600 20 T 675 20 T 750 20 T 825 20 T 900 20 T 975 20 T 1050 20 T 1125 20 T 1200 20" fill="none" stroke="currentColor" strokeWidth="2" opacity=".55" />
      <path d="M0 32 Q 37.5 17 75 32 T 150 32 T 225 32 T 300 32 T 375 32 T 450 32 T 525 32 T 600 32 T 675 32 T 750 32 T 825 32 T 900 32 T 975 32 T 1050 32 T 1125 32 T 1200 32" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".3" />
    </svg>
  );
}

/** Toran bunting strip. */
export function Toran({ className }: { className?: string }) {
  return <div className={cn("toran w-full", className)} aria-hidden="true" />;
}

/** Clay diya with a flickering flame. */
export function Diya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={cn("h-10 w-14", className)} aria-hidden="true">
      <path className="flame" d="M32 4 C38 12 38 19 32 24 C26 19 26 12 32 4 Z" fill="#F2A51A" />
      <path className="flame" d="M32 11 C35 15 35 19 32 22 C29 19 29 15 32 11 Z" fill="#FFF3C4" />
      <path d="M4 26 C10 26 18 28 32 28 C46 28 54 26 60 26 C56 38 46 44 32 44 C18 44 8 38 4 26 Z" fill="#C0582B" />
      <path d="M10 30 C18 33 46 33 54 30" stroke="#F2A51A" strokeWidth="1.5" fill="none" strokeDasharray="2 3" />
    </svg>
  );
}

/** Side view of a little tempo traveller, used for the scroll progress. */
export function TempoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 16" className={cn("h-4 w-[34px]", className)} aria-hidden="true">
      <path d="M2 4 Q2 2 4 2 H24 Q27 2 29 5 L32 9 V12 H2 Z" fill="#7A1F1F" />
      <path d="M25 3.5 H24 V8 H30.5 L28.3 5 Q27 3.5 25 3.5 Z" fill="#FDF1D8" />
      <rect x="5" y="4" width="4" height="3.5" rx=".6" fill="#FDF1D8" />
      <rect x="11" y="4" width="4" height="3.5" rx=".6" fill="#FDF1D8" />
      <rect x="17" y="4" width="4" height="3.5" rx=".6" fill="#FDF1D8" />
      <path d="M2 9.5 H32" stroke="#F2A51A" strokeWidth="1.2" />
      <circle cx="8" cy="12.5" r="2.6" fill="#2B1D16" />
      <circle cx="26" cy="12.5" r="2.6" fill="#2B1D16" />
      <circle cx="8" cy="12.5" r="1" fill="#F2A51A" />
      <circle cx="26" cy="12.5" r="1" fill="#F2A51A" />
    </svg>
  );
}
